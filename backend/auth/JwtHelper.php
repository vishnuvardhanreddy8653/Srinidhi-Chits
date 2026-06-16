<?php
class JwtHelper {

    private static $secret = 'CHANGE_THIS_SECRET';

    public static function generateToken($payload){
        $header = base64_encode(json_encode(['alg'=>'HS256','typ'=>'JWT']));
        $body   = base64_encode(json_encode($payload));

        $signature = hash_hmac(
            'sha256',
            $header.'.'.$body,
            self::$secret,
            true
        );

        return $header.'.'.$body.'.'.base64_encode($signature);
    }

    public static function validateToken($token){
        $parts = explode('.', $token);
        if(count($parts) !== 3){
            return false;
        }

        $expected = base64_encode(
            hash_hmac(
                'sha256',
                $parts[0].'.'.$parts[1],
                self::$secret,
                true
            )
        );

        return hash_equals($expected, $parts[2]);
    }
}
