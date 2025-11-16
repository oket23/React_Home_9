import {getCharacters} from "@/config/api.config.ts";
import instance from "@/services/api/interseptors.api.ts";

export const CharacterService = {
    getCharacters: (page: number = 1, name: string = "") =>
        instance({
            url: getCharacters(page, name),
            method: "GET"
        }),
}