import { Feather, MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import Login from '../modals/Login';

const Header = () => {
  const [loginVisible, setLoginVisible] = useState(false);

  return (
    <>
      <View className="mt-3 px-4 mb-3">
        <View className="flex-row items-center justify-between rounded-3xl bg-white/95 px-5 py-4 shadow-lg">
          {/* logo + title */}
          <View className="flex-row items-center">
            <View className="w-11 h-11 rounded-full bg-orange-100 items-center justify-center mr-3 shadow-md">
              <MaterialIcons name="flight-takeoff" size={22} color="#D97706" />
            </View>
          </View>

          {/* language + user icons */}
          <View className="flex-row gap-3">
            {/* language icon */}
            <Pressable>
              <View className="w-11 h-11 rounded-full bg-white border border-slate-200 shadow-sm items-center justify-center">
                <MaterialIcons name="language" size={20} color={"#64748B"} />
              </View>
            </Pressable>

            {/* profile icon opens login modal */}
            <Pressable onPress={() => setLoginVisible(true)}>
              <View className="w-11 h-11 rounded-full bg-white border border-slate-200 shadow-sm items-center justify-center relative">
                <Feather name="user" size={20} color={"#64748B"} />
                <View className="w-3.5 h-3.5 rounded-full bg-orange-400 border-2 border-white absolute -top-0.5 -right-0.5" />
              </View>
            </Pressable>
          </View>
        </View>
      </View>

      {/* Login modal */}
      <Login loginVisible={loginVisible} setLoginVisible={setLoginVisible} />
    </>
  );
};

export default Header;
