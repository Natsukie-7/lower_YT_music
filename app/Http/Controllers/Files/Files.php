<?php

namespace App\Http\Controllers\Files;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\File as FileModel;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class Files extends Controller
{
    public function AddFile(Request $request)
    {
        // Validação
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string|max:1000',
            'file' => 'required|string'
        ]);

        $user = $this->authorization->user; // usuário logado

        $base64String = trim($request->input('file'));

        // Validação do Base64
        if (!preg_match('/^\s*data:([a-zA-Z0-9\/\-\+]+);base64,([A-Za-z0-9+\/=]+)\s*$/', $base64String, $matches)) {
            return $this->sendError("Arquivo inválido");
        }

        $mimeType = $matches[1];
        $base64Data = $matches[2];

        // Decodifica o arquivo
        $decodedFile = base64_decode($base64Data);

        if ($decodedFile === false) {
            return $this->sendError("Erro ao decodificar o arquivo");
        }

        // Cria a entrada na tabela files
        $file = FileModel::create([
            'title' => $request->input('title'),
            'description' => $request->input('description'),
            'src' => $decodedFile, 
            'mime_type' => $mimeType
        ]);

        $user->files()->attach($file->id);

        return $this->sendResponse(200, [
            'file' => [
                'id' => $file->id,
                'title' => $file->title,
                'description' => $file->description,
                'src' => $file->src, // Base64 seguro
                'mime_type' => $file->mime_type
            ]
        ], 'Arquivo enviado e relacionado com sucesso');
    }
}