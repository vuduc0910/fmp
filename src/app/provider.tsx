import { theme } from "@/themes/theme";
import { MantineProvider } from "@mantine/core";

export function Provider({ children }: { children: React.ReactNode }) {
  return <MantineProvider theme={theme}>{children}</MantineProvider>;
}
