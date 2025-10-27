import { useAuth } from '@/providors/authProvidors';
import React from 'react';
import { SafeAreaView, Text } from 'react-native';


const profile = () => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const session = useAuth(); 
  console.log(session)
  return (
    <SafeAreaView>
      <Text>
        {session?.email|| 'No user logged in'}
      </Text>
    </SafeAreaView>
  );
}

export default profile