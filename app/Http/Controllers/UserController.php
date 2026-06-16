<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Shop;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{

    public function index()
    {
        $users = User::where('id', '!=', auth()->id())->get();

        return Inertia::render('Users/UsersIndex', [
            'users' => $users
        ]);
    }


    public function create(Request $request)
    {
        logActivity(
            'create_user',
            'Utilisateur créé: ' . $request->email
        );
        return Inertia::render('Users/CreateUser', [
            'shops' => Shop::all()
        ]);

    }


    public function store(Request $request)
    {
        if (auth()->user()->role !== 'admin') {
            abort(403);
        }

        $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:6',
            'role' => 'required',
            'shop_id' => 'required|exists:shops,id'
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => $request->role,
            'shop_id' => $request->shop_id
        ]);
        $role = \App\Models\Role::where('name', $request->role)->first();

        if ($role) {
            $user->roles()->sync([$role->id]);
        }

        return redirect()->route('users.index');
    }

    public function edit(User $user)
    {
        if ($user->id === auth()->id()) {
            abort(403);
        }

        return Inertia::render('Users/EditUser', [
            'user' => $user,
            'shops' => Shop::all() //  IMPORTANT
        ]);
    }



    public function update(Request $request, User $user)
    {
        if (auth()->user()->role !== 'admin') {
            abort(403);
        }

        if ($user->id === auth()->id()) {
            abort(403); // empêche auto-modification
        }

        $request->validate([
            'name' => 'required|string',
            'email' => 'required|email',
            'role' => 'required',
            'shop_id' => 'required|exists:shops,id'
        ]);

        $user->update([
            'name' => $request->name,
            'email' => $request->email,
            'role' => $request->role,
            'shop_id' => $request->shop_id
        ]);

        $role = \App\Models\Role::where('name', $request->role)->first();

        if ($role) {
            $user->roles()->sync([$role->id]);
        }

        return redirect()->route('users.index');
    }

    public function destroy(User $user)
    {
        if (auth()->user()->role !== 'admin') {
            abort(403);
        }

        if ($user->id === auth()->id()) {
            return back()->with('error', 'Impossible de supprimer votre compte');
        }

        if ($user->role === 'admin') {
            return back()->with('error', 'Impossible de supprimer un admin');
        }

        $user->delete();

        return redirect()->route('users.index');
    }


    public function switchShop(Request $request)
    {
        if (auth()->user()->role !== 'admin') {
            abort(403);
        }

        $request->validate([
            'shop_id' => 'required|exists:shops,id'
        ]);

        session([
            'active_shop_id' => $request->shop_id
        ]);

        return back();
    }

    // public function switchBack()
    // {
    //     if (auth()->user()->role !== 'admin') {
    //         abort(403);
    //     }

    //     session()->forget('active_shop_id');

    //     return back();
    // }
}
