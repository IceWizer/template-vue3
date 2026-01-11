import type { Request } from "@/types/axios";
import type { PersonCreateRequest, PersonIndexRequest, PersonIndexResponse, PersonShowResponse } from "@/types/stores/person";
import { apiRequest } from "@/utils/axios";
import { defineStore } from "pinia";

export const usePersonStore = defineStore(
    "person",
    {
        state: () => ({
            persons: [] as PersonIndexResponse[]
        }),
        actions: {
            async index(): Promise<PersonIndexResponse[]> {
                const request: Request<PersonIndexRequest> = {
                    url: "person",
                    method: "GET"
                };

                const response: PersonIndexResponse[] = await apiRequest<PersonIndexRequest, PersonIndexResponse[]>(request);

                this.persons = response;

                return response;
            },
            async create(person: PersonCreateRequest): Promise<PersonShowResponse> {
                const request: Request<PersonCreateRequest> = {
                    url: "person",
                    method: "POST",
                    data: person
                };

                const response = await apiRequest<PersonCreateRequest, PersonShowResponse>(request);

                return response;
            }
        }
    }
);