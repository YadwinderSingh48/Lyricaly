import { LyricsLine } from '@/components';
import { useAudioPlayer } from 'expo-audio';
import { Image } from 'expo-image';
import React, { FC, useCallback, useEffect, useRef, useState } from 'react';
import { Button, Platform, View } from 'react-native';
import Animated, {
  cancelAnimation,
  scrollTo,
  useAnimatedReaction,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const LYRICS = [
  { start: 13930, text: "Underneath a neon sky, we ran so wild" },
  { start: 17380, text: "Every heartbeat echoing like thunder" },
  { start: 20300, text: "Koudou ga marudeka ni tlaibin no" },
  { start: 23750, text: "Yoi yoi hibitteta" },
  { start: 27300, text: "The world was loud but our heartsyour voice" },
  { start: 30480, text: "Calling me home through the noise" },
  { start: 33670, text: "Sono koe ga boku wo ichi ni michibita" },

  { start: 40330, text: "Every moment felt like fate" },
  { start: 43520, text: "Two souls drawn, no time to waste" },
  { start: 46700, text: "Even when the lights turn cold" },
  { start: 48830, text: "Kimi dake wa kienakata" },
  { start: 51750, text: "You were the fire I could hold" },

  { start: 57590, text: "It's only us in this universe" },
  { start: 61320, text: "Spinning fast, but we never burst" },
  { start: 64770, text: "Even through the highs and lows" },
  { start: 67950, text: "You're the one I'm holding close" },
  { start: 70610, text: "It's only us, no need to run" },
  { start: 73890, text: "We shine brighter than the sun" },
  { start: 77350, text: "No matter where the stars align" },
  { start: 80540, text: "You and I, we're in a" },
  { start: 82210, text: "It's a lie." },

  { start: 112220, text: "Shadows try to blur the view we see" },
  { start: 116210, text: "But love like this wasn't meant to be" },
  { start: 119140, text: "We danced through doubt, broke every chain" },
  { start: 122330, text: "Now nothing will feel the same" },

  { start: 126590, text: "Every heartbeat found its place" },
  { start: 129780, text: "Like a rhythm only we could trace" },
  { start: 132960, text: "Even when the silence came" },
  { start: 135350, text: "Kokoro dake ga hibiteta" },
  { start: 138270, text: "You were the spark in all my flames" },

  { start: 144110, text: "It's only us" },
  { start: 146500, text: "In this universe spinning fast" },
  { start: 149430, text: "But we never burst" },
  { start: 151030, text: "Even through the highs and lows" },
  { start: 154210, text: "You're the one I'm holding close" },
  { start: 156860, text: "It's only us" },
  { start: 159250, text: "No need to run" },
  { start: 160580, text: "We shine brighter than the sun" },
  { start: 163800, text: "No matter where the stars light" },
  { start: 166970, text: "You and I" },
  { start: 168040, text: "Now we're in a swan" },

  { start: 182650, text: "Zuttoisshoni" },

  { start: 195930, text: "No fear, no end, no yesterday" },
  { start: 198850, text: "Just hearts that never fade away" },
  { start: 202340, text: "We made a world inside our trust" },
  { start: 205790, text: "It's only us" },

  { start: 214290, text: "It's only us" },
  { start: 220960, text: "It's only us" },
  { start: 223090, text: "In this universe" },
  { start: 224410, text: "No more doubt, no more reverse" },
  { start: 227860, text: "Even when the night feels long" },
  { start: 231050, text: "You're the rhythm to my song" },
  { start: 233710, text: "It's only us" },
  { start: 235830, text: "No need to run" },
  { start: 237180, text: "We shine brighter than the sun" },
  { start: 240630, text: "As the galaxies combust" },
  { start: 243820, text: "One thing remains" },
  { start: 245150, text: "It's only yours" }
];

const Home: FC = () => {
  const insets = useSafeAreaInsets();
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const scrollViewRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useSharedValue(0);
  const isProgrammaticScroll = useSharedValue(false);
  const lineLayouts = useRef<Array<{ y: number; height: number } | undefined>>([]);
  const viewportHeightRef = useRef(0);
  const contentHeightRef = useRef(0);

  const source = require('../../assets/audio/onlyus.mp3')
   const player = useAudioPlayer(source);

  const currentIndexRef = useRef(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      if (!isProgrammaticScroll.value) {
        scrollOffset.value = event.contentOffset.y;
      }
    },
    onBeginDrag: (event) => {
      cancelAnimation(scrollOffset);
      isProgrammaticScroll.value = false;
      scrollOffset.value = event.contentOffset.y;
    },
  });

  useAnimatedReaction(
    () => isProgrammaticScroll.value ? scrollOffset.value : null,
    (offset) => {
      if (offset !== null) {
        scrollTo(scrollViewRef, 0, offset, false);
      }
    }
  );

  const scrollToLyric = useCallback((index: number) => {
    const line = lineLayouts.current[index];
    const height = viewportHeightRef.current;
    if (!line || height === 0) return;

    const maxOffset = Math.max(0, contentHeightRef.current - height);
    const targetOffset = Math.max(
      0,
      Math.min(maxOffset, line.y + line.height / 2 - height * 0.44)
    );

    isProgrammaticScroll.value = true;
    scrollOffset.value = withSpring(
      targetOffset,
      {
        damping: 18,
        stiffness: 110,
        mass: 0.9,
      },
      (finished) => {
        if (finished) {
          isProgrammaticScroll.value = false;
        }
      }
    );
  }, [isProgrammaticScroll, scrollOffset]);

  useEffect(() => {
    const animationDelay = 300;
    const subscription = player.addListener('playbackStatusUpdate', (event) => {
      const timeMs = event.currentTime * 1000 - animationDelay;
      const currentIndex = currentIndexRef.current;

      if (
        currentIndex < LYRICS.length - 1 &&
        timeMs >= LYRICS[currentIndex + 1].start - animationDelay
      ) {
        const newIndex = currentIndex + 1;
        currentIndexRef.current = newIndex;
        setActiveIndex(newIndex);
        scrollToLyric(newIndex);
      }
    });

    return () => subscription.remove();
  }, [player, scrollToLyric]);

  const handlePlayPause = () => {
    if(player.paused) {
      player.play()
    } else {
      player.pause();
    }
  }

  return (
    <View style={{ flex: 1,  }} >
      {/* <StatusBar translucent={true} backgroundColor='transparent' /> */}
      <View style={{ paddingTop: insets.top, flex: 1 }}>
        <Animated.ScrollView
          ref={scrollViewRef}
          style={{ flex: 1 }}
          onLayout={(event) => {
            const height = event.nativeEvent.layout.height;
            viewportHeightRef.current = height;
            setViewportHeight(height);
          }}
          onContentSizeChange={(_, height) => {
            contentHeightRef.current = height;
          }}
          onScroll={scrollHandler}
          scrollEventThrottle={16}
          contentContainerStyle={{
            gap: 10,
            paddingBottom: insets.bottom + Math.max(20, viewportHeight * 0.5),
            paddingHorizontal: 20,
            paddingTop: Math.max(90, viewportHeight * 0.44 - 28),
          }}
        >
          {LYRICS.map((line, index) => (
            <LyricsLine
              key={line.start}
              text={line.text}
              index={index}
              currentActiveIndex={activeIndex}
              onLayout={(event) => {
                lineLayouts.current[index] = {
                  y: event.nativeEvent.layout.y,
                  height: event.nativeEvent.layout.height,
                };
              }}
            />
          ))}
        </Animated.ScrollView>
        {/* playback toggle only; scrolling now driven by audio time */}
        <View style={{ alignItems: 'center', padding: 20, position:'absolute', bottom:40, left:0 }}>
          <Button title={!player.paused ? 'Pause' : 'Play'} onPress={handlePlayPause} color="black" />
        </View>
      </View>
      <Image
        source={require('../../assets/images/bg_image.webp')}
        style={{
          position:'absolute',
          top:0,
          bottom:0,
          left:0,
          right:0,
          zIndex:-1
        }}
        blurRadius={60}
      />

{/* Top fade */}
<View
  style={{
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 120,
    pointerEvents: 'none',
    // @ts-ignore
    experimental_backgroundImage: 'linear-gradient(to bottom, rgba(164, 164, 164, 0.79), transparent)',
    // filter:  Platform.OS === 'android' ? 'blur(8)' : undefined,
  }}
/>

{/* Bottom fade */}
<View
  style={{
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
    pointerEvents: 'none',
    // @ts-ignore
    experimental_backgroundImage: 'linear-gradient(to top, rgba(220, 220, 220, 0.45), transparent)',
    filter: Platform.OS === 'android' ? 'blur(8px)' : undefined,
  }}
/>
    </View>
  )
}

export default Home