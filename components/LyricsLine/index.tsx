import React, { FC, memo, useEffect, useMemo } from 'react';
import { LayoutChangeEvent, Platform } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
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
    progress.value = withTiming(index === currentActiveIndex ? 1 : 0, {
      duration: 380,
      easing: Easing.out(Easing.cubic),
    });
  }, [currentActiveIndex, index, progress]);

  const activeIndex = useSharedValue(0);

  useEffect(() => {
    activeIndex.value = withSpring(currentActiveIndex, {
      damping: 24,
      stiffness: 140,
      mass: 1,
    });
  }, [activeIndex, currentActiveIndex]);

  const animatedContainer = useAnimatedStyle(() => {
    const distance = Math.abs(index - activeIndex.value);
    const scale = interpolate(
      distance,
      [0, 1, 2],
      [1.025, 1.01, 1],
      'clamp'
    );
    const opacity = interpolate(
      distance,
      [0, 2, 4],
      [1, 0.72, 0.42],
      'clamp'
    );

    return {
      transform: [{ translateY: interpolate(distance, [0, 2, 4], [0, 3, 8], 'clamp') }, { scale }],
      opacity,
    };
  });

  const animatedText = useAnimatedStyle(() => {
    return {
      color: interpolateColor(
        progress.value,
        [0, 1],
        ['#ffffff69', '#ffffff']
      ),
    };
  });

  const styledMemo = useMemo(() => ({
    filter: Platform.OS === 'android'
      ? `blur(${index === currentActiveIndex ? 0 : 1.4})`
      : undefined,
  }), [index, currentActiveIndex]);

  return (
    <Animated.View style={[styles.container, animatedContainer]}>
      <Animated.Text style={[styles.text, animatedText, styledMemo]}>
        {text}
      </Animated.Text>
    </Animated.View>
  );
};

export default memo(LyricsLine)