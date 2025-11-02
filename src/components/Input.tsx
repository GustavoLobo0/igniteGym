import { ComponentProps, useState } from "react";
import { Input as GlueStackInput, InputField } from "@gluestack-ui/themed";
import { MaterialIcons } from "@expo/vector-icons";
import { Pressable } from "react-native";

type Props = ComponentProps<typeof InputField> & {
  visibilityIcon?: boolean;
};

export function Input({ visibilityIcon, ...rest }: Props) {
  const [isSecure, setIsSecure] = useState(true);

  const currentIcon = isSecure ? "visibility-off" : "visibility";
  const iconColor = currentIcon === "visibility" ? "#00B37E" : "#ffffffbb";

  return (
    <GlueStackInput
      bg="$gray700"
      h="$14"
      borderWidth="$0"
      borderRadius="$md"
      alignItems="center"
      flexDirection="row"
      px="$3"
    >
      <InputField
        {...rest}
        color="$white"
        fontFamily="$body"
        placeholderTextColor="$gray300"
        flex={1}
        secureTextEntry={isSecure}
      />

      {visibilityIcon && (
        <Pressable onPress={() => setIsSecure(!isSecure)}>
          {() => (
            <MaterialIcons
              name={isSecure ? "visibility-off" : "visibility"}
              size={22}
              color={iconColor} 
            />
          )}
        </Pressable>
      )}
    </GlueStackInput>
  );
}
