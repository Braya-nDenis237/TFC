<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class LogController extends Controller
{
    public function logs()
    {
        $logs = \App\Models\ActivityLog::with('user')
            ->latest()
            ->limit(50)
            ->get();

        return Inertia::render('Logs/LogsIndex', [
            'logs' => $logs
        ]);
    }
}
