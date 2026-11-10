"use client";

import {
  AvatarGroup,
  Carousel,
  Column,
  Flex,
  Heading,
  Media,
  SmartLink,
  Text,
} from "@once-ui-system/core";

interface ProjectCardProps {
  href: string;
  priority?: boolean;
  compact?: boolean;
  images: string[];
  title: string;
  content: string;
  description: string;
  avatars: { src: string }[];
  link: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  compact = false,
  images = [],
  title,
  content,
  description,
  avatars,
  link,
}) => {
  const isVideo = (src: string) => /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(src);

  return (
    <Column fillWidth gap="m" minWidth={0}>
      <Carousel
        aspectRatio="16 / 9"
        sizes={compact ? "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 480px" : "(max-width: 960px) 100vw, 960px"}
        items={images.map((image) => {
          if (isVideo(image)) {
            return {
              slide: (
                <Media
                  src={image}
                  alt={title}
                  aspectRatio="16 / 9"
                  objectFit="contain"
                  style={{ background: "#000" }}
                />
              ),
              alt: title,
            };
          }

          return {
            slide: image,
            alt: title,
          };
        })}
      />
      <Flex
        direction={compact ? "column" : "row"}
        s={{ direction: "column" }}
        fillWidth
        paddingX="s"
        paddingTop="12"
        paddingBottom="24"
        gap={compact ? "m" : "l"}
      >
        {title && (
          <Flex flex={compact ? undefined : 5}>
            <Heading as="h2" wrap="balance" variant={compact ? "heading-strong-l" : "heading-strong-xl"}>
              {title}
            </Heading>
          </Flex>
        )}
        {(avatars?.length > 0 || description?.trim() || content?.trim()) && (
          <Column flex={compact ? undefined : 7} gap="16">
            {avatars?.length > 0 && <AvatarGroup avatars={avatars} size="m" reverse />}
            {description?.trim() && (
              <Text wrap="balance" variant="body-default-s" onBackground="neutral-weak">
                {description}
              </Text>
            )}
            <Flex gap="24" wrap>
              {content?.trim() && (
                <SmartLink
                  suffixIcon="arrowRight"
                  style={{ margin: "0", width: "fit-content" }}
                  href={href}
                >
                  <Text variant="body-default-s">Read case study</Text>
                </SmartLink>
              )}
              {link && (
                <SmartLink
                  suffixIcon="arrowUpRightFromSquare"
                  style={{ margin: "0", width: "fit-content" }}
                  href={link}
                >
                  <Text variant="body-default-s">View project</Text>
                </SmartLink>
              )}
            </Flex>
          </Column>
        )}
      </Flex>
    </Column>
  );
};
