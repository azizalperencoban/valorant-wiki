const BASE_URL = "https://valorant-api.com/v1";


async function fetchData(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`API Hatası: ${response.status} - Veriler yüklenemedi.`);
  }
  const result = await response.json();
  return result.data;
}


export async function getAgents() {
  return await fetchData("/agents?isPlayableCharacter=true");
}

export async function getAgentById(uuid) {
  return await fetchData(`/agents/${uuid}`);
}


export async function getWeapons() {
  return await fetchData("/weapons");
}

export async function getWeaponById(uuid) {
  return await fetchData(`/weapons/${uuid}`);
}


export async function getMaps() {
  return await fetchData("/maps");
}

export async function getMapById(uuid) {
  return await fetchData(`/maps/${uuid}`);
}