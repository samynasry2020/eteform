/**
 * Runtime safeguards for sales-platform outbound.
 * Emergency pause can be flipped via env without code deploy.
 */

export type SalesPlatformConfig = {
  emergencyPause: boolean;
  dryRunDefault: boolean;
  maxSendsPerHour: number;
  maxSendsPerDay: number;
  bouncePauseRate: number;
  complaintPauseRate: number;
};

export function getSalesPlatformConfig(
  env: NodeJS.ProcessEnv = process.env,
): SalesPlatformConfig {
  return {
    emergencyPause:
      env.SALES_PLATFORM_EMERGENCY_PAUSE === "1" ||
      env.SALES_PLATFORM_EMERGENCY_PAUSE === "true",
    dryRunDefault:
      env.SALES_PLATFORM_DRY_RUN !== "0" && env.SALES_PLATFORM_DRY_RUN !== "false",
    maxSendsPerHour: Number(env.SALES_PLATFORM_MAX_SENDS_PER_HOUR ?? 20),
    maxSendsPerDay: Number(env.SALES_PLATFORM_MAX_SENDS_PER_DAY ?? 80),
    bouncePauseRate: Number(env.SALES_PLATFORM_BOUNCE_PAUSE_RATE ?? 0.05),
    complaintPauseRate: Number(env.SALES_PLATFORM_COMPLAINT_PAUSE_RATE ?? 0.001),
  };
}
