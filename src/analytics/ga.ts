const DEFAULT_GA_ID = "G-ZPHNLB993Z";

type GAEventParams = {
  category: string;
  action: string;
  label?: string;
  value?: number;
  nonInteraction?: boolean;
  transport?: "beacon" | "xhr" | "image";
};

type ReactGAType = {
  initialize: (id: string) => void;
  event: (params: GAEventParams) => void;
  send: (params: { hitType: string; page: string; title?: string }) => void;
};

let gaInstance: ReactGAType | null = null;
let initializing: Promise<ReactGAType> | null = null;
let enabled = false;
const queued: Array<(ga: ReactGAType) => void> = [];

const getMeasurementId = () =>
  (import.meta as { env?: Record<string, string | undefined> }).env
    ?.VITE_GA_MEASUREMENT_ID || DEFAULT_GA_ID;

const loadGA = async () => {
  if (gaInstance) return gaInstance;
  if (initializing) return initializing;

  initializing = import("react-ga4").then((mod) => {
    const ga = (mod.default ?? mod) as ReactGAType;
    ga.initialize(getMeasurementId());
    gaInstance = ga;
    enabled = true;
    const pending = queued.splice(0, queued.length);
    pending.forEach((fn) => fn(ga));
    return ga;
  });

  return initializing;
};

export const ensureGA = () => loadGA();

export const sendPageview = (page: string, title?: string) => {
  if (enabled && gaInstance) {
    gaInstance.send({ hitType: "pageview", page, title });
    return;
  }
  queued.push((ga) => ga.send({ hitType: "pageview", page, title }));
  void loadGA();
};

export const sendEvent = (params: GAEventParams) => {
  if (enabled && gaInstance) {
    gaInstance.event(params);
    return;
  }
  queued.push((ga) => ga.event(params));
  void loadGA();
};
