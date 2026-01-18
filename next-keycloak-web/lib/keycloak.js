import Keycloak from "keycloak-js";

export function createKeycloakClient() {
  const url =
    process.env.NEXT_PUBLIC_KEYCLOAK_URL || "http://localhost:9001";
  const realm = process.env.NEXT_PUBLIC_KEYCLOAK_REALM || "demo";
  const clientId =
    process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID || "demo-client";

  return new Keycloak({ url, realm, clientId });
}
