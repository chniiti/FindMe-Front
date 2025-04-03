export interface UserProfileDTO{
    firstname: string;
    lastname: string;
    email: string;
    profilePicture: string;  // Chaîne encodée en Base64 représentant l'image
    documents: string[];     // Liste de chaînes encodées en Base64 représentant les documents
}