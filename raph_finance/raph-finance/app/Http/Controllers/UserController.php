<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class UserController extends Controller
{
    public function getUsers(): JsonResponse
    {
        try {
            $allUsers = User::select(['id', 'name', 'email', 'role', 'created_at'])->get();
            
            return response()->json([
                'status' => 'success',
                'data' => $allUsers,
            ]);
        } catch (\Exception $e) {
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }

    public function getSingleUser($id): JsonResponse
    {
        try {
            $singleUser = User::find($id);

            if (!$singleUser) {
                return response()->json([
                    'status' => 'fail',
                    'message' => 'user not found',
                ], 404);
            }

            return response()->json([
                'status' => 'success',
                'data' => $singleUser,
            ]);
        } catch (\Exception $e) {
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }

    public function deleteUser($id): JsonResponse
    {
        try {
            $user = User::find($id);
            
            if (!$user) {
                return response()->json([
                    'status' => 'fail',
                    'message' => 'user not found',
                ], 404);
            }

            $user->delete();

            return response()->json([
                'message' => 'user deleted successfully',
                'status' => 'success',
            ]);
        } catch (\Exception $e) {
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }

    public function updateUser(Request $request, $id): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $id,
            'password' => 'sometimes|string|min:6',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => $validator->errors()->first(),
            ], 400);
        }

        try {
            $user = User::find($id);

            if (!$user) {
                return response()->json(['message' => 'user not found'], 404);
            }

            $updateData = [];
            if ($request->has('name')) $updateData['name'] = $request->name;
            if ($request->has('email')) $updateData['email'] = $request->email;
            if ($request->has('password')) $updateData['password'] = Hash::make($request->password);

            $user->update($updateData);

            return response()->json([
                'status' => 201,
                'message' => 'user updated successfully',
                'updatedUser' => $user->fresh(),
            ]);
        } catch (\Exception $e) {
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }
}