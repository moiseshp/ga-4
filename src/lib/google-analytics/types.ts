// Defines the structure for a standard GA4 event
export interface GA4Event {
  action: string;
  params?: {
    [key: string]: string | number | undefined;
  };
}
