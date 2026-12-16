type ApplicationStatus = 'applied' | 'interview' | 'offer' | 'rejected'

interface JobApplication {
    id: number;
    company: string;
    role: string;
    appliedDate: number;
    notes: string;
    status: ApplicationStatus;
    salary?: string;
    jobUrl?: string;
}