import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import InputField from "@/components/InputField";
import LoadingState from "@/components/ui/LoadingState";
import { icons } from "@/constants";
import { useSupabaseSession } from "@/lib/supabase-session";

const Profile = () => {
  const { user, loading } = useSupabaseSession();

  if (loading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center">
        <LoadingState message="Carregando perfil..." />
      </SafeAreaView>
    );
  }

  const firstName = user?.user_metadata?.first_name || "Não informado";
  const lastName = user?.user_metadata?.last_name || "Não informado";
  const email = user?.email || "Não informado";
  const phone = user?.user_metadata?.phone || "Não informado";
  const avatarUrl = user?.user_metadata?.avatar_url;

  return (
    <SafeAreaView className="flex-1">
      <ScrollView className="px-5" contentContainerStyle={{ paddingBottom: 120 }}>
        <Text className="text-2xl font-JakartaBold my-5">Meu perfil</Text>

        <View className="flex items-center justify-center my-5">
          <Image
            source={avatarUrl ? { uri: avatarUrl } : icons.profile}
            style={{ width: 110, height: 110, borderRadius: 110 / 2 }}
            className="rounded-full h-[110px] w-[110px] border-[3px] border-white shadow-sm shadow-neutral-300"
          />
        </View>

        <View className="flex flex-col items-start justify-center bg-white rounded-lg shadow-sm shadow-neutral-300 px-5 py-3">
          <View className="flex flex-col items-start justify-start w-full">
            <InputField
              label="Nome"
              placeholder={firstName}
              containerStyle="w-full"
              inputStyle="p-3.5"
              editable={false}
            />

            <InputField
              label="Sobrenome"
              placeholder={lastName}
              containerStyle="w-full"
              inputStyle="p-3.5"
              editable={false}
            />

            <InputField
              label="E-mail"
              placeholder={email}
              containerStyle="w-full"
              inputStyle="p-3.5"
              editable={false}
            />

            <InputField
              label="Telefone"
              placeholder={phone}
              containerStyle="w-full"
              inputStyle="p-3.5"
              editable={false}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
