export type Template = {
  id: string;
  name: string;
  text: string;
};

export type Contact = {
  phone: string;
  name?: string;
};

export type CampaignPayload = {
  contacts: Contact[];
  delay: number;
  template: string;
};

export type CampaignLog = {
  id: string;
  templateId: string;
  total: number;
  sent: number;
  failed: number;
  createdAt: number;
};
