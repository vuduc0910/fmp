import { Box, Stack, Text } from "@mantine/core";

export function IntroSection() {
  return (
    <Box bg="white" py={40} pb={80} px={160}>
      <Stack gap={80} align="center">
        <Text
          ff="var(--font-alexandria-sans)"
          fw={500}
          fz="30px"
          lh={1.4}
          c="#f68d2b"
          ta="center"
          w={1600}
        >
          Beyond our standard medical center services, Family Medical Practice
          has a policy of reaching out to the community to address public health
          and wellness issues, supporting residents with various healthy
          lifestyle activities, workshops and events as well as taking part in
          charity initiatives.
        </Text>

        <Stack gap={40} align="center" w={1024}>
          <Text
            ff="var(--font-alexandria-sans)"
            fw={300}
            fz="20px"
            lh={1.5}
            c="#373737"
          >
            We have regularly released public information via social media and
            articles (both in print and online) in multiple languages on health
            issues that affect our patients. These include topics such as
            problems arising from rapid urbanization; the increasing prevalence
            of fast food; and the rising epidemic of obesity in children and
            adults that can result in lifelong diseases such as diabetes and
            hypertension. We release general interest articles on medical topics
            prepared by our doctors on a monthly basis in local magazines and
            websites.
          </Text>

          <Text
            ff="var(--font-alexandria-sans)"
            fw={300}
            fz="20px"
            lh={1.5}
            c="#373737"
          >
            We have also sought to educate our communities with much-needed
            information on mental health and wellbeing—especially in support of
            those who are new to the community and face stress and loneliness as
            they attempt to acclimatize to life here. We write and make
            presentations on issues such as drug/internet addiction and suicidal
            ideation in teenagers; sex education; STI awareness; and child
            abuse.
          </Text>
        </Stack>
      </Stack>
    </Box>
  );
}
