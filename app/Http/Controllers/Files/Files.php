<?php

namespace App\Http\Controllers\Files;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\File as FileModel;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class Files extends Controller
{
    public function fetchFile(Request $request, $id)
    {
        $file = FileModel::find($id);

        if (!$file) {
            return $this->sendError("Arquivo não encontrado", 404);
        }

        $fileData = $file->toArray();

        return $this->sendResponse(200, $fileData);
    }

    public function getFilesList(Request $request)
    {
        $files = FileModel::with(['users:id,name'])->get();

        return $this->sendResponse(200, $files);
    }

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
                'src' => $file->src,
                'mime_type' => $file->mime_type
            ]
        ], 'Arquivo enviado e relacionado com sucesso');
    }

    public function updateFile(Request $request, $id)
    {
        $file = FileModel::find($id);

        if (!$file) {
            return $this->sendError("Arquivo não encontrado", 404);
        }

        // Validação (file opcional agora)
        $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'nullable|string|max:1000',
            'file' => 'nullable|string'
        ]);

        // Atualiza campos básicos
        if ($request->has('title')) {
            $file->title = $request->input('title');
        }

        if ($request->has('description')) {
            $file->description = $request->input('description');
        }

        // Se vier novo arquivo em base64
        if ($request->has('file')) {
            $base64String = trim($request->input('file'));

            if (!preg_match('/^\s*data:([a-zA-Z0-9\/\-\+]+);base64,([A-Za-z0-9+\/=]+)\s*$/', $base64String, $matches)) {
                return $this->sendError("Arquivo inválido");
            }

            $mimeType = $matches[1];
            $base64Data = $matches[2];

            $decodedFile = base64_decode($base64Data);

            if ($decodedFile === false) {
                return $this->sendError("Erro ao decodificar o arquivo");
            }

            $file->src = $decodedFile;
            $file->mime_type = $mimeType;
        }

        $file->save();

        return $this->sendResponse(200, [
            'file' => $file
        ], 'Arquivo atualizado com sucesso');
    }

    public function deleteFile(Request $request, $id)
    {
        $file = FileModel::find($id);

        if (!$file) {
            return $this->sendError("Arquivo não encontrado", 404);
        }

        // Remove relação com usuários (se houver pivot)
        $file->users()->detach();

        // Deleta o arquivo
        $file->delete();

        return $this->sendResponse(200, null, "Arquivo deletado com sucesso");
    }
}