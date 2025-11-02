import { ButtonSpinner, Button as GlueStackButton, Text } from "@gluestack-ui/themed";
import { ComponentProps } from "react";

type Props = ComponentProps<typeof GlueStackButton> & {
  title: string;
  isLoading?: boolean
  variant?: 'solid' | 'outline'
}

export function Button({ title, variant = 'solid', isLoading = false, ...rest }: Props) {
  return (
    <GlueStackButton
      {...rest}
      w="$full"
      h="$14"
      bg={variant === 'solid' ? "$green700" : "$transparent"}
      borderWidth={variant === 'solid' ? "$0" : "$1"}
      borderColor="$green500"
      rounded="$sm"
      $active-bg={variant === 'solid' ? "$green500" : "$gray500"}
      disabled={isLoading}>

      {isLoading ? <ButtonSpinner /> : <Text color={variant === 'solid' ? "$white" : "$green500"}>{title}</Text>}
    </GlueStackButton>
  )
}