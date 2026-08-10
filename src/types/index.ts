export interface HouseholdWithParticipants {
  id: string;
  houseNumber: string;
  headName: string;
  phone: string;
  createdAt: Date;
  participants: ParticipantData[];
}

export interface ParticipantData {
  id: string;
  householdId: string;
  name: string;
  age: number;
  gender: string;
  category: string;
  checkedIn: boolean;
  checkInTime: Date | null;
  registrationNumber: string;
  qrCode: string;
  household?: {
    houseNumber: string;
    headName: string;
    phone: string;
  };
}

export interface DashboardStats {
  totalHouseholds: number;
  totalParticipants: number;
  totalAnak: number;
  totalRemaja: number;
  totalDewasa: number;
  totalLansia: number;
  totalCheckedIn: number;
}

export interface EventSettingsData {
  id: string;
  eventName: string;
  eventDate: string;
  eventTime: string;
  location: string;
}

export interface PrizeData {
  id: string;
  prizeName: string;
  winnerParticipantId: string | null;
  winner?: ParticipantData | null;
  wonAt: Date | null;
  createdAt: Date;
}

export interface MemberInput {
  name: string;
  age: number;
  gender: "L" | "P";
}
