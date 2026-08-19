export type Certification = {
  title: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
};

export const certifications: Certification[] = [];
