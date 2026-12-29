import { Column, Heading, SmartLink, Text } from "@once-ui-system/core/components";
import { Meta, Schema } from "@once-ui-system/core/modules";
import { Posts } from "@/components/research/Posts";
import { baseURL, research, person } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: research.title,
    description: research.description,
    baseURL: baseURL,
    image: person.avatar,
    path: research.path,
  });
}

export default function Research() {
  return (
    <Column maxWidth="m" paddingTop="24">
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        title={research.title}
        description={research.description}
        path={research.path}
        image={person.avatar}
        author={{
          name: person.name,
          url: `${baseURL}/research`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column paddingX="l" gap="16" marginBottom="l">
        <Heading as="h1" variant="heading-strong-xl">
          {research.title}
        </Heading>
        <Text variant="body-default-m" onBackground="neutral-weak">
          Selected work in applied AI, IoT, digital health, and verifiable credentials.
          Three published papers at IEEE LA-CCI and INCITEL, plus a paper accepted
          and presented at HRFEST Robotics 2026, currently in press.
        </Text>
        <SmartLink href="https://orcid.org/0009-0006-3400-1353" suffixIcon="arrowUpRightFromSquare">
          View ORCID profile
        </SmartLink>
      </Column>
      <Column fillWidth flex={1} gap="40">
        <Posts columns="2" direction="column" />
      </Column>
    </Column>
  );
}
