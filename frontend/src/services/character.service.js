import api from "./api";

export const getCharacters = (token) => {
    return api.get("/characters", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};

export const createCharacter = (
    token,
    characterData
) => {
    return api.post(
        "/characters",
        characterData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
};

export const deleteCharacter = (
    token,
    characterId
) => {
    return api.delete(
        `/characters/${characterId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
};
export const updateCharacter = (
    token,
    characterId,
    characterData
) => {
    return api.put(
        `/characters/${characterId}`,
        characterData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
};