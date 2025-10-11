import { Box, Divider, Flex, Stack, Text } from "@mantine/core";

export function ContentSection() {
  return (
    <Box bg="white" py={80} pb={120} px={160}>
      <Flex gap={80} align="flex-start">
        <Stack gap={50} flex={1}>
          <Divider color="#114c38" opacity={0.2} />

          <Text
            ff="var(--font-alexandria-sans)"
            fw={500}
            fz="30px"
            lh={1.4}
            c="#114c38"
          >
            Many of the above topics have also been presented as medical health
            talks to audiences such as school groups and corporate entities.
          </Text>

          <Text
            ff="var(--font-alexandria-sans)"
            fw={500}
            fz="30px"
            lh={1.4}
            c="#114c38"
          >
            In addition, our SIMBA parenting group serves to assist new and
            expecting mothers with group discussions on essential issues in
            newborn care.
          </Text>
        </Stack>

        <Stack gap={40} flex={1}>
          <Text
            ff="var(--font-alexandria-sans)"
            fw={300}
            fz="20px"
            lh={1.5}
            c="#373737"
          >
            We are the proud sponsors of many major outdoor sports activities,
            providing medical stations and ambulance support for events such as
            the HCMC Run, Champion Dash, Iron Man, Color Me Run and the Balanced
            Bike Run. The types of events we support also include international
            school sports and consulate fairs and bazaars.
          </Text>

          <Text
            ff="var(--font-alexandria-sans)"
            fw={300}
            fz="20px"
            lh={1.5}
            c="#373737"
          >
            For those interested, we provide guided medical center tours to
            allow visitors a sense of what happens within a medical center, and
            offer medical training courses in techniques such as CPR and the
            Heimlich maneuver.
          </Text>

          <Text
            ff="var(--font-alexandria-sans)"
            fw={300}
            fz="20px"
            lh={1.5}
            c="#373737"
          >
            On several occasions, we have closed all our medical centers and
            devoted our entire staff and resources to visiting and assisting
            impoverished people in remote communities, providing treatment,
            medical equipment, education, household necessities and supplies. In
            2016, Family Medical Practice distributed 3,500 care packages to
            villagers in Kon Plong as our doctors treated hundreds of people in
            desperate need, and we presented an ultrasound machine worth over
            $70,000 to the district's medical station.
          </Text>
        </Stack>
      </Flex>
    </Box>
  );
}
