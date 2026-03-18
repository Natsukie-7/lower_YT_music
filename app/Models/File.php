<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\User as UserModel;

class File extends Model
{
    use HasFactory;

    protected $table = 'files';
    protected $fillable = ['title', 'description', 'src', 'mime_type'];

    public $timestamps = true;

    public function getSrcAttribute($value)
    {
        return base64_encode($value);
    }

    public function users()
    {
        return $this->belongsToMany(
            UserModel::class, 
            'files_users', 
            'file_id', 
            'user_id'
        );
    }
}