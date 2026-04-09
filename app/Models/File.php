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

    public function toArray(): array
    {
        $array = parent::toArray();

        // pega o primeiro usuário (criador)
        $array['user'] = $this->users->first();

        // remove o array de users
        unset($array['users']);

        return $this->convertKeysToCamelCase($array);
    }
    
    protected function convertKeysToCamelCase(array $array): array
    {
        $result = [];

        foreach ($array as $key => $value) {
            $camelKey = lcfirst(str_replace(' ', '', ucwords(str_replace('_', ' ', $key))));

            if (is_array($value)) {
                $result[$camelKey] = $this->convertKeysToCamelCase($value);
            } else {
                $result[$camelKey] = $value;
            }
        }

        return $result;
    }
}