
import { icons } from "../../assets/constants/icons";
import { images } from "../../assets/constants/images";
import { Tabs } from "expo-router";
import { Image, ImageBackground, Text, View } from "react-native";

type TabIconProps = {
    // image: any; // Remove if not used
    icon: any;  // Replace 'any' with the correct type if available, e.g., ImageSourcePropType
    name: string;
    focused: boolean;
};

const TabIcon = ({ focused, icon, name }: TabIconProps) => {
  if (focused) {
    return (
      <ImageBackground
        source={images.highlight}
        className="flex-row items-center justify-center w-full min-w-[112px]  min-h-[52px] mt-4 rounded-full "
        resizeMode="stretch"
      >
        <Image source={icon} style={{ tintColor: '#151312' }} className="w-5 h-5" />
        <Text className="text-secondary text-base font-semibold ml-2">{name}</Text>
      </ImageBackground>
    );
  } else {
    return (
      <View className="flex items-center justify-center mt-4 rounded-full overflow-hidden">
        <Image source={icon} style={{ tintColor: '#A8B5DB' }} className="w-5 h-5" />
      </View>
    );
  }
};

export default function _Layout() {
    return (
        <Tabs
        screenOptions={{
            tabBarShowLabel:false,
            tabBarItemStyle:{
                width:100,
                height:100,
                display:'flex',
                justifyContent:'center',
                alignItems:'center',
            },
            tabBarStyle: {
                backgroundColor: '#0f0d23',
                borderColor:'#0f0d23',
                marginHorizontal:20,
                marginBottom: 36,
                borderRadius: 50,
                position: 'absolute',
                height:52,
                overflow: 'hidden',      
            }
        }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused}   icon={icons.home} name={'Home'} />
                    )
                }}
            >
            </Tabs.Screen>
            <Tabs.Screen
                name="search"
                options={{
                    
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused} icon={icons.search} name={'Search'} />
                    )
                }}
            >

            </Tabs.Screen>
            <Tabs.Screen
                name="saved"

                options={{
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused}  icon={icons.save} name={'Saved'} />
                    )
                }}
            >
            </Tabs.Screen>
            <Tabs.Screen
                name="profile"
                options={{
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused}  icon={icons.person} name={'Profile'} />
                    )
                }}
            >
            </Tabs.Screen>

        </Tabs>
    )
}