<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class LibrarianMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->user()->role !== 'librarian') {
            return response()->json([
                'message' => 'Access denied. Librarian only.'
            ], 403);
        }

        return $next($request);
    }
}
