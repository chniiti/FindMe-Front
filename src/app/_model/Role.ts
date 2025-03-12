export class Role{
    roleId!: number
    role!: ERole
}

export enum ERole{
    ADMIN,
    INGENIEURAFFAIRE,
    CHARGERECRUTEMENT,
    CANDIDAT,
    ENTREPRISE
}