import {useQuery} from "@tanstack/react-query";
import {CharacterService} from "@/services/character/character.service.ts";
import type {CharacterWrapper} from "@/types/character.type.ts";

export const useCharactersQuery = (page: number, name: string = "") => {
    return useQuery({
        queryKey: ['characters', page, name],
        queryFn: () =>
            CharacterService.getCharacters(page, name)
                .then(res => res.data as CharacterWrapper)
    });
};