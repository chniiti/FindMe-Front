import { User } from "./User";
import { UserProfileDTO } from "./UserProfileDTO";

export class FileData{
    id!: number;
    name!: string;
    type!: string;
    filePath!: string; // Chemin du fichier sur le disque
    data!: Uint8Array; // Données binaires (optionnel)
    user!: UserProfileDTO; // Association avec un utilisateur
    uploadDate?: Date;

}