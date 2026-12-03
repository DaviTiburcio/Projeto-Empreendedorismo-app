#include <WiFi.h>
#include <WebServer.h>
#include <ModbusMaster.h>

// ==========================================================
// RS485 / MAX485
// ==========================================================

#define MAX485_DE_RE 4
#define RX2_PIN 16
#define TX2_PIN 17

ModbusMaster node;

// ==========================================================
// WIFI
// ==========================================================

const char* SSID = "FLORESTA-VIVA";
const char* SENHA = "Floresta123";

WebServer server(80);

// ==========================================================
// VARIÁVEIS DO SENSOR
// ==========================================================

float temperaturaSolo = 0.0;
float umidadeSolo = 0.0;
int condutividadeEletrica = 0;

bool sensorOnline = false;

// ==========================================================
// CONTROLE DO MAX485
// ==========================================================

void preTransmission() {
  digitalWrite(MAX485_DE_RE, HIGH);
}

void postTransmission() {
  digitalWrite(MAX485_DE_RE, LOW);
}

// ==========================================================
// LEITURA DO SENSOR
// ==========================================================

void lerSensor() {

  uint8_t result;

  // Lê 3 registradores a partir do endereço 0x0000
  result = node.readHoldingRegisters(0x0000, 3);

  if (result == node.ku8MBSuccess) {

    // Registro 0 = Umidade
    umidadeSolo =
      node.getResponseBuffer(0) / 10.0;

    // Registro 1 = Temperatura
    temperaturaSolo =
      node.getResponseBuffer(1) / 10.0;

    // Registro 2 = Condutividade Elétrica
    condutividadeEletrica =
      node.getResponseBuffer(2);

    sensorOnline = true;

    // Mostra no Monitor Serial
    Serial.println();
    Serial.println("========== SENSOR ==========");

    Serial.print("Temperatura: ");
    Serial.print(temperaturaSolo, 1);
    Serial.println(" C");

    Serial.print("Umidade: ");
    Serial.print(umidadeSolo, 1);
    Serial.println(" %");

    Serial.print("Condutividade eletrica: ");
    Serial.print(condutividadeEletrica);
    Serial.println(" uS/cm");

  } else {

    sensorOnline = false;

    Serial.print("Erro Modbus: ");
    Serial.println(result, HEX);
  }
}

// ==========================================================
// API /api/sensor
// ==========================================================

void handleSensor() {

  String json = "{";

  json += "\"tempSolo\":";
  json += String(temperaturaSolo, 1);

  json += ",\"umiSoloRaw\":";
  json += String(umidadeSolo, 1);

  json += ",\"ecRaw\":";
  json += String(condutividadeEletrica);

  json += ",\"sensorOnline\":";
  json += sensorOnline ? "true" : "false";

  json += "}";

  // Permite que o site faça a requisição
  server.sendHeader(
    "Access-Control-Allow-Origin",
    "*"
  );

  server.send(
    200,
    "application/json",
    json
  );
}

// ==========================================================
// PÁGINA PRINCIPAL
// ==========================================================

void handleRoot() {

  String html = R"rawliteral(
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Floresta Viva</title>

    <style>
        body {
            background: #07110d;
            color: white;
            font-family: Arial, sans-serif;
            text-align: center;
            padding: 40px;
        }

        .card {
            max-width: 500px;
            margin: auto;
            padding: 30px;
            border: 1px solid #10B981;
            border-radius: 20px;
        }

        .valor {
            font-size: 25px;
            margin: 15px;
        }

        a {
            color: #10B981;
        }
    </style>
</head>

<body>

<div class="card">

    <h1>Floresta Viva</h1>

    <p>ESP32 online.</p>

    <div class="valor">
        Temperatura: )rawliteral";

  html += String(temperaturaSolo, 1);
  html += " &deg;C";

  html += R"rawliteral(
    </div>

    <div class="valor">
        Umidade: )rawliteral";

  html += String(umidadeSolo, 1);
  html += " %";

  html += R"rawliteral(
    </div>

    <div class="valor">
        Condutividade: )rawliteral";

  html += String(condutividadeEletrica);
  html += " &micro;S/cm";

  html += R"rawliteral(
    </div>

    <p>
        <a href="/api/sensor">
            Ver JSON do sensor
        </a>
    </p>

</div>

</body>
</html>
)rawliteral";

  server.send(
    200,
    "text/html",
    html
  );
}

// ==========================================================
// SETUP
// ==========================================================

void setup() {

  // --------------------------------------------------------
  // USB
  // --------------------------------------------------------

  Serial.begin(115200);

  // --------------------------------------------------------
  // MAX485
  // --------------------------------------------------------

  pinMode(
    MAX485_DE_RE,
    OUTPUT
  );

  digitalWrite(
    MAX485_DE_RE,
    LOW
  );

  // --------------------------------------------------------
  // RS485
  // --------------------------------------------------------

  Serial2.begin(
    4800,
    SERIAL_8N1,
    RX2_PIN,
    TX2_PIN
  );

  // --------------------------------------------------------
  // MODBUS
  // --------------------------------------------------------

  node.begin(
    1,
    Serial2
  );

  node.preTransmission(
    preTransmission
  );

  node.postTransmission(
    postTransmission
  );

  // --------------------------------------------------------
  // WIFI
  // --------------------------------------------------------

  WiFi.mode(
    WIFI_AP
  );

  WiFi.softAP(
    SSID,
    SENHA
  );

  Serial.println();
  Serial.println("=================================");
  Serial.println(" FLORESTA VIVA");
  Serial.println("=================================");

  Serial.print("Rede Wi-Fi: ");
  Serial.println(SSID);

  Serial.print("IP do ESP32: ");
  Serial.println(WiFi.softAPIP());

  // --------------------------------------------------------
  // SERVIDOR
  // --------------------------------------------------------

  server.on(
    "/",
    handleRoot
  );

  server.on(
    "/api/sensor",
    handleSensor
  );

  server.begin();

  Serial.println("Servidor HTTP iniciado.");

  // --------------------------------------------------------
  // PRIMEIRA LEITURA
  // --------------------------------------------------------

  lerSensor();
}

// ==========================================================
// LOOP
// ==========================================================

void loop() {

  // Mantém o servidor funcionando
  server.handleClient();

  // Faz nova leitura a cada 2 segundos
  static unsigned long ultimaLeitura = 0;

  if (millis() - ultimaLeitura >= 2000) {

    ultimaLeitura = millis();

    lerSensor();
  }
}