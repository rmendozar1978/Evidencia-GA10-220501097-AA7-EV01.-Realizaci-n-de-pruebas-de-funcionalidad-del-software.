<?php
/**
 * Procesador opcional de formulario para hosting tradicional con soporte PHP (Apache/cPanel).
 * IMPORTANTE: Este archivo NO se ejecuta en GitHub Pages ni en servidores puramente estáticos.
 * No expone trazas ni credenciales; requiere configurar el destinatario antes de pasar a producción.
 */

declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'mensaje' => 'Método no permitido.']);
    exit;
}

function limpiarTexto(string $valor): string
{
    $sinSaltos = str_replace(["\r", "\n", "\0"], ' ', trim($valor));
    return htmlspecialchars($sinSaltos, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

$nombre = isset($_POST['nombre']) ? limpiarTexto((string) $_POST['nombre']) : '';
$correoRaw = isset($_POST['correo']) ? trim((string) $_POST['correo']) : '';
$correoValido = filter_var($correoRaw, FILTER_VALIDATE_EMAIL);
$asunto = isset($_POST['asunto']) ? limpiarTexto((string) $_POST['asunto']) : '';
$mensajeRaw = isset($_POST['mensaje']) ? trim((string) $_POST['mensaje']) : '';
$mensaje = htmlspecialchars($mensajeRaw, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$acepta = isset($_POST['acepta_politica']) && $_POST['acepta_politica'] === 'on';

$errores = [];

if (mb_strlen($nombre) < 3 || mb_strlen($nombre) > 100) {
    $errores[] = 'Nombre inválido.';
}
if ($correoValido === false || preg_match('/[\r\n]/', $correoRaw)) {
    $errores[] = 'Correo electrónico inválido.';
}
if (mb_strlen($asunto) < 4 || mb_strlen($asunto) > 120) {
    $errores[] = 'Asunto inválido.';
}
if (mb_strlen($mensajeRaw) < 10 || mb_strlen($mensajeRaw) > 2000) {
    $errores[] = 'El mensaje debe tener entre 10 y 2000 caracteres.';
}
if (!$acepta) {
    $errores[] = 'Debe aceptar la política de tratamiento de datos.';
}

if (!empty($errores)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'mensaje' => 'Datos incompletos o inválidos.', 'errores' => $errores]);
    exit;
}

// Reemplazar con el correo real configurado en el servidor de hosting antes de habilitar mail().
$destinatario = '[PENDIENTE: correo_destino_hosting]';

if (strpos($destinatario, '[PENDIENTE') !== false) {
    http_response_code(200);
    echo json_encode([
        'ok' => true,
        'mensaje' => 'Validación en servidor completada. Configure la cuenta destinataria en el servidor para habilitar el envío real.'
    ]);
    exit;
}

$cabeceras = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: noreply@libreria-luz.invalid',
    'Reply-To: ' . $correoValido
];

$cuerpo = "Nombre: {$nombre}\nCorreo: {$correoValido}\nAsunto: {$asunto}\n\nMensaje:\n{$mensajeRaw}\n";
$enviado = @mail($destinatario, 'Contacto Web - ' . $asunto, $cuerpo, implode("\r\n", $cabeceras));

if (!$enviado) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'mensaje' => 'No fue posible procesar el envío en este servidor.']);
    exit;
}

http_response_code(200);
echo json_encode(['ok' => true, 'mensaje' => 'Mensaje procesado correctamente por el servidor.']);
