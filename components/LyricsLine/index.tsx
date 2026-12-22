import React, { FC, memo, useEffect, useMemo } from 'react';
import { LayoutChangeEvent, Platform } from 'react-native';
import Animated, { interpolate, interpolateColor, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import styles from './styles';

interface LyricsLineProps {
  text: string;
  isHighlighted?: boolean;
  onLayout?: (event: LayoutChangeEvent) => void;
  index: number;
  currentActiveIndex:number;
  // scrollY:SharedValue<number>;
  // itemPositions:SharedValue<Record<number, number>>;
  // itemHeights:SharedValue<Record<number, number>>;
}

// const LyricsLine:FC<LyricsLineProps> = ({ text, isHighlighted, index, currentActiveIndex }) => {
//   const isActive = index === currentActiveIndex;
//   const animatedRef = useAnimatedRef();
//   const activeVal = useSharedValue(0);
//   const activeValFake = useSharedValue(0);
//   // useEffect(()=>{
//   //   activeVal.value = withTiming(isActive ? 1:0,{duration:300}) 
//   // },[isActive]);

//   useEffect(() => {
//   if (isActive) {
//     activeVal.value = withSpring(1, {
//       damping: 18,
//       stiffness: 160,
//       mass: 1,
//       // overshootClamping: false,
//     });
    
//   } else {
//     activeVal.value = withTiming(0,{duration:300})
//   }
// }, [isActive]);
// useEffect(()=>{
// if((index===currentActiveIndex+1)||(index===currentActiveIndex-1)||index===currentActiveIndex) {
     
//     activeValFake.value = withTiming(1, 
      
//       {duration:300, easing: Easing.inOut(Easing.ease)}
//     );
//     } else {
//       activeValFake.value = withTiming(0,{duration:300})
//     }
// },[index,currentActiveIndex]);

//   const animatedStyle = useAnimatedStyle(()=>{
//       return {
//         transform: [
//           {
//             // scale: isActive ? withSpring(1.028, {
//             //   damping:16,
//             //   stiffness:160,
//             //   mass:1
            
//             // }) : 1
//             scale : interpolate(activeVal.value, [0,1],[1,1.025])
//           }
//         ],
//         opacity: isActive ? withSpring(1, {
//               damping:16,
//               stiffness:160,
//               mass:1
            
//             }) : 0.6,
//         // opacity: interpolate(activeVal.value,[0,1],[0.6,1])
//         // paddingVertical: interpolate(activeVal.value,[0,1],[1,12])
//       }
//   },[isActive,activeVal,activeVal.value]);
//   const measureLayout = () => {
//     'worklet';
//     const measureMent =  measure(animatedRef);
//     console.log("meadurement ",measureMent);
//   }

//   const animatedText = useAnimatedStyle(()=>{
//     return {
//       color: interpolateColor(activeVal.value,[0,1],["#ffffff69","#fff"])
//     }
//   },[activeVal.value,activeVal])

//   const animatedFakeView = useAnimatedStyle(()=>{
//     return {
//       height: interpolate(activeValFake.value,[0,1],[1,16]),
//       // backgroundColor:'red'
//     }
//   },[activeValFake,activeValFake.value])

//   return (
//     <Animated.View style={[styles.container,animatedStyle,{
//       // marginVertical:isActive?20 :0,
//       // backgroundColor:'red'
//     }]}
//     ref={animatedRef}
//       onLayout={measureLayout}
//     >
//       <Animated.View style={animatedFakeView} />
//       <Animated.Text style={[styles.text, 
//       // animatedText,
//      Platform.OS==='android' && {
//         filter: `blur(${isActive?0:1.2})`
//       },
//         { color: isHighlighted ? '#fff' : '#ffffff69' }
//         ]}>{text}</Animated.Text>
//          <Animated.View style={animatedFakeView} />
//     </Animated.View>
//   )
// }


const LyricsLine: FC<LyricsLineProps> = ({
  text,
  index,
  currentActiveIndex,
}) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withSpring(
      index === currentActiveIndex ? 1 : 0,
      {
        damping: 18,
        stiffness: 160,
        mass: 1,
      }
    );
  }, [currentActiveIndex]);

  const activeIndex = useSharedValue(0);

useEffect(() => {
  activeIndex.value = withSpring(currentActiveIndex, {
    damping: 24,
    stiffness: 140,
    mass:1
  });
}, [currentActiveIndex]);



  const animatedContainer = useAnimatedStyle(() => {
    const distance = Math.abs(index - activeIndex.value);
    //  const margin = interpolate(
    //   distance,
    //   [0, 1, 2, 3,4],
    //   [16, 10, 8,6,4],
    //  'clamp'
    // );
    // return {
    //   transform: [
    //     {
    //       scale: interpolate(progress.value, [0, 1], [1, 1.026]),
    //     },
    //   ],
    //   opacity: interpolate(progress.value, [0, 1], [0.5, 1]),
    //   marginVertical: margin
    // };

    const margin = interpolate(
      distance,
      [0, 1, 2, 3],
      [18, 12, 6, 2],
      'clamp'
    );

    // Very subtle scale
    const scale = interpolate(
      distance,
      [0, 1, 2],
      [1.04, 1.015, 1],
     'clamp'
    );

    // Elegant opacity falloff
    const opacity = interpolate(
      distance,
      [0, 2, 4],
      [1, 0.75, 0.45],
     'clamp'
    );

    return {
      marginVertical: margin,
      transform: [{ scale }],
      opacity,
    };
  });
//   const distance = Math.abs(index - activeIndex.value);
// const blur2 = interpolate(
//       distance,
//       [0, 2, 4],
//       [1, 1.75, 2.45],
//      'clamp'
//     );
  const animatedText = useAnimatedStyle(() => {
     const distance = Math.abs(index - activeIndex.value);
    return {
      color: interpolateColor(
        progress.value,
        [0, 1],
        ["#ffffff69", "#ffffff"]
      ),
     
    };
  });



//   const distance = useDerivedValue(() => {
//   return Math.abs(index - activeIndex.value);
// },[index,activeIndex,activeIndex.value]);
// const blur = useDerivedValue(() => {
//   return interpolate(
//     distance.value,
//     [0, 2, 4],
//     [0, 1.8, 2.4],
//     'clamp'
//   );
// },[distance,distance.value]);
const styledMemo = useMemo(()=>({
  filter: Platform.OS==='android' ? `blur(${index===currentActiveIndex?0:1.4})` :undefined
}),[Platform,index,currentActiveIndex]);
  return (
    <Animated.View style={[styles.container, animatedContainer]}>
      <Animated.Text  style={[styles.text, animatedText,styledMemo]}>
        {text}
      </Animated.Text>
    </Animated.View>
  );
};

export default memo(LyricsLine)