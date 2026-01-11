export type PersonIndexRequest = object;

export type PersonIndexResponse = {
    id: string; // uuid
    name: string; // usual name
    firstnames?: string; // first names
    birthname?: string | null; // birth name
    birthDate?: string | null; // birth date
    deathDate?: string | null; // death date
    hasChildren?: boolean; // has children (boolean)
}

export type PersonCreateRequest = {
    name: string;
    firstnames: string;
    birthname: string;
    birthDate: string;
    birthCertificate: number;
    deathDate: string;
    deathCertificate: number;
}

export type PersonShowResponse = {
    id?: string | null;
    name?: string | null;
    firstnames?: string | null;
    birthname?: string | null;
    birthDate?: string | null;
    birthCertificate?: number | null;
    deathDate?: string | null;
    deathCertificate?: number | null;
    parents?: PersonRelativeShowResponse[] | null;
    children?: PersonRelativeShowResponse[] | null;
}

export type PersonRelativeShowResponse = Omit<PersonShowResponse, 'parents' | 'children'>;