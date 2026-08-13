import "server-only";
import { getDBEvidence } from "../actions/core";

export const getAddressEvidence = {
  name: "get_address_evidence",
  description: "Query known evidence for an EVM address.",
  inputSchema: {
    address: "string",
  },

  execute: async ({ address }: { address: string }) =>
    getDBEvidence({ address }),
};
