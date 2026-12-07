export const limits = {
  desksPerUser: Number(process.env.MAX_DESKS_PER_USER ?? 3),
  manualRunsPerDay: Number(process.env.MAX_RUNS_PER_USER_PER_DAY ?? 5),
};
