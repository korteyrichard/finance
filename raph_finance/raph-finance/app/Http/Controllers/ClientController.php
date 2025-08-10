<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\User;
use App\Models\Loan;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class ClientController extends Controller
{
    public function createClient(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'firstName' => 'required|string|max:255',
            'lastName' => 'required|string|max:255',
            'dateOfBirth' => 'required|date',
            'gender' => 'required|string|in:male,female,other',
            'idNumber' => 'required|string|unique:clients,id_number',
            'email' => 'required|email|unique:clients,email',
            'phone' => 'required|string|max:20',
            'address' => 'required|string|max:500',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'fail',
                'message' => $validator->errors()->first()
            ], 400);
        }

        $existingClient = Client::where('email', $request->email)->first();
        if ($existingClient) {
            return response()->json([
                'status' => 'fail',
                'message' => 'Client with that email already exists'
            ], 409);
        }

        try {
            $client = Client::create([
                'first_name' => $request->firstName,
                'last_name' => $request->lastName,
                'date_of_birth' => $request->dateOfBirth,
                'gender' => $request->gender,
                'id_number' => $request->idNumber,
                'email' => $request->email,
                'phone' => $request->phone,
                'address' => $request->address,
                'created_by_user_id' => Auth::id(),
            ]);

            return response()->json([
                'status' => 'success',
                'message' => 'client created successfully',
                'client' => $client
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Failed to create client'
            ], 500);
        }
    }

    public function getClients(): JsonResponse
    {
        try {
            if (!Auth::check()) {
                return response()->json([
                    'status' => 401,
                    'message' => 'Unauthorized'
                ], 401);
            }

            $user = User::with('clients')->find(Auth::id());

            if (!$user) {
                return response()->json([
                    'status' => 404,
                    'message' => 'clients not found'
                ], 404);
            }

            return response()->json([
                'status' => 200,
                'clients' => $user->clients
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 500,
                'message' => 'there is an error with getting the clients',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function getAllClients(): JsonResponse
    {
        try {
            $clients = Client::with([
                'user:id,name,email,role',
                'loans:id,client_id,loan_amount,amount_left,interest_rate'
            ])->get();

            if ($clients->isEmpty()) {
                return response()->json([
                    'status' => 404,
                    'message' => 'clients not found'
                ], 404);
            }

            return response()->json([
                'status' => 200,
                'clients' => $clients
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 500,
                'message' => 'there is an error with getting the clients'
            ], 500);
        }
    }

    public function getSingleClient($id): JsonResponse
    {
        try {
            $client = Client::with([
                'user:id,name,email,role',
                'loans:id,client_id,loan_amount,amount_left,interest_rate'
            ])->find($id);

            if (!$client) {
                return response()->json([
                    'status' => 404,
                    'message' => 'client not found'
                ], 404);
            }

            return response()->json([
                'status' => 200,
                'client' => $client
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 500,
                'message' => 'there is an error with getting the client'
            ], 500);
        }
    }

    public function deleteClient($id): JsonResponse
    {
        try {
            $client = Client::find($id);

            if (!$client) {
                return response()->json([
                    'status' => 404,
                    'message' => 'there is no client with this id'
                ], 404);
            }

            $client->delete();

            return response()->json([
                'status' => 200,
                'message' => 'client deleted successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 500,
                'message' => 'there is an error with deleting the client'
            ], 500);
        }
    }

    public function updateClient(Request $request, $id): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'firstName' => 'sometimes|string|max:255',
            'lastName' => 'sometimes|string|max:255',
            'dateOfBirth' => 'sometimes|date',
            'gender' => 'sometimes|string|in:male,female,other',
            'idNumber' => 'sometimes|string|unique:clients,id_number,' . $id,
            'email' => 'sometimes|email|unique:clients,email,' . $id,
            'phone' => 'sometimes|string|max:20',
            'address' => 'sometimes|string|max:500',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => $validator->errors()->first()
            ], 402);
        }

        try {
            $client = Client::find($id);

            if (!$client) {
                return response()->json([
                    'message' => 'Client not found or no changes made'
                ], 404);
            }

            $updateData = [];
            if ($request->has('firstName')) $updateData['first_name'] = $request->firstName;
            if ($request->has('lastName')) $updateData['last_name'] = $request->lastName;
            if ($request->has('dateOfBirth')) $updateData['date_of_birth'] = $request->dateOfBirth;
            if ($request->has('gender')) $updateData['gender'] = $request->gender;
            if ($request->has('idNumber')) $updateData['id_number'] = $request->idNumber;
            if ($request->has('email')) $updateData['email'] = $request->email;
            if ($request->has('phone')) $updateData['phone'] = $request->phone;
            if ($request->has('address')) $updateData['address'] = $request->address;

            $client->update($updateData);

            return response()->json([
                'message' => 'Client updated successfully',
                'client' => $client->fresh()
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'There was an error updating the client'
            ], 500);
        }
    }

    public function getClientsByUserId($id): JsonResponse
    {
        try {
            if (!$id) {
                return response()->json([
                    'status' => 'fail',
                    'message' => 'User ID is required'
                ], 400);
            }

            $clients = Client::where('created_by_user_id', $id)
                ->select([
                    'first_name',
                    'last_name',
                    'date_of_birth',
                    'gender',
                    'address',
                    'phone',
                    'email',
                    'id_number'
                ])
                ->get();

            return response()->json([
                'status' => 'success',
                'results' => $clients->count(),
                'clients' => $clients
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Failed to fetch clients'
            ], 500);
        }
    }
}