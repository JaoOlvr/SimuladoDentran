import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {
  OctopusDevHead,
  OctopusDevTentacle,
  OctopusDevWordmark,
} from './OctopusDevLogo';

interface CompanyIntroOverlayProps {
  onFinish: () => void;
}

/**
 * Tela de introdução animada da Octopus Dev exibida ao abrir o aplicativo.
 * Utiliza exclusivamente animações nativas (useNativeDriver: true) para garantir 60 FPS fluidos.
 */
export function CompanyIntroOverlay({ onFinish }: CompanyIntroOverlayProps) {
  const saindoRef = useRef(false);

  // Camadas de animação
  const overlayOpacity = useRef(new Animated.Value(1)).current;
  const contentScale = useRef(new Animated.Value(1)).current;

  const badgeOpacity = useRef(new Animated.Value(0)).current;
  const badgeTranslateY = useRef(new Animated.Value(10)).current;

  const glowScale = useRef(new Animated.Value(0.8)).current;
  const glowOpacity = useRef(new Animated.Value(0)).current;

  const pulseRingScale = useRef(new Animated.Value(0.7)).current;
  const pulseRingOpacity = useRef(new Animated.Value(0)).current;

  const headOpacity = useRef(new Animated.Value(0)).current;
  const headScale = useRef(new Animated.Value(0.45)).current;

  const leftTentacleOpacity = useRef(new Animated.Value(0)).current;
  const leftTentacleY = useRef(new Animated.Value(-16)).current;
  const leftTentacleWave = useRef(new Animated.Value(0)).current;

  const centerTentacleOpacity = useRef(new Animated.Value(0)).current;
  const centerTentacleY = useRef(new Animated.Value(-18)).current;

  const rightTentacleOpacity = useRef(new Animated.Value(0)).current;
  const rightTentacleY = useRef(new Animated.Value(-16)).current;
  const rightTentacleWave = useRef(new Animated.Value(0)).current;

  const wordmarkOpacity = useRef(new Animated.Value(0)).current;
  const wordmarkTranslateY = useRef(new Animated.Value(20)).current;

  const dividerScaleX = useRef(new Animated.Value(0)).current;
  const footerOpacity = useRef(new Animated.Value(0)).current;
  const footerTranslateY = useRef(new Animated.Value(10)).current;

  const iniciarSaida = () => {
    if (saindoRef.current) return;
    saindoRef.current = true;

    Animated.parallel([
      Animated.timing(overlayOpacity, {
        toValue: 0,
        duration: 420,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(contentScale, {
        toValue: 1.05,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => {
      onFinish();
    });
  };

  useEffect(() => {
    // Onda orgânica contínua sutil nos tentáculos laterais
    const waveLoop = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(leftTentacleWave, {
            toValue: 1,
            duration: 900,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(rightTentacleWave, {
            toValue: 1,
            duration: 900,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(leftTentacleWave, {
            toValue: 0,
            duration: 900,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(rightTentacleWave, {
            toValue: 0,
            duration: 900,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]),
      ])
    );

    // Coreografia principal de entrada
    const introSequence = Animated.sequence([
      // 1. Glow ambiente + Badge "DESENVOLVIDO POR" + Cabeça do polvo
      Animated.parallel([
        Animated.timing(glowOpacity, {
          toValue: 0.45,
          duration: 500,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(glowScale, {
          toValue: 1.05,
          duration: 700,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(badgeOpacity, {
          toValue: 1,
          duration: 400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(badgeTranslateY, {
          toValue: 0,
          duration: 400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(headOpacity, {
          toValue: 1,
          duration: 320,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.spring(headScale, {
          toValue: 1,
          tension: 60,
          friction: 7,
          useNativeDriver: true,
        }),
      ]),

      // 2. Tentáculos deslizam em cascata fluida + anel sonar expansivo
      Animated.parallel([
        Animated.sequence([
          Animated.timing(pulseRingOpacity, {
            toValue: 0.55,
            duration: 120,
            useNativeDriver: true,
          }),
          Animated.parallel([
            Animated.timing(pulseRingScale, {
              toValue: 1.45,
              duration: 680,
              easing: Easing.out(Easing.cubic),
              useNativeDriver: true,
            }),
            Animated.timing(pulseRingOpacity, {
              toValue: 0,
              duration: 680,
              easing: Easing.out(Easing.cubic),
              useNativeDriver: true,
            }),
          ]),
        ]),
        // Tentáculo esquerdo
        Animated.parallel([
          Animated.timing(leftTentacleOpacity, {
            toValue: 1,
            duration: 280,
            useNativeDriver: true,
          }),
          Animated.spring(leftTentacleY, {
            toValue: 0,
            tension: 65,
            friction: 8,
            useNativeDriver: true,
          }),
        ]),
        // Tentáculo central (com pequeno atraso)
        Animated.sequence([
          Animated.delay(70),
          Animated.parallel([
            Animated.timing(centerTentacleOpacity, {
              toValue: 1,
              duration: 280,
              useNativeDriver: true,
            }),
            Animated.spring(centerTentacleY, {
              toValue: 0,
              tension: 65,
              friction: 8,
              useNativeDriver: true,
            }),
          ]),
        ]),
        // Tentáculo direito
        Animated.sequence([
          Animated.delay(140),
          Animated.parallel([
            Animated.timing(rightTentacleOpacity, {
              toValue: 1,
              duration: 280,
              useNativeDriver: true,
            }),
            Animated.spring(rightTentacleY, {
              toValue: 0,
              tension: 65,
              friction: 8,
              useNativeDriver: true,
            }),
          ]),
        ]),
        // Wordmark Octopus Dev sobe suavemente
        Animated.sequence([
          Animated.delay(120),
          Animated.parallel([
            Animated.timing(wordmarkOpacity, {
              toValue: 1,
              duration: 420,
              easing: Easing.out(Easing.cubic),
              useNativeDriver: true,
            }),
            Animated.timing(wordmarkTranslateY, {
              toValue: 0,
              duration: 450,
              easing: Easing.out(Easing.back(1.2)),
              useNativeDriver: true,
            }),
          ]),
        ]),
      ]),

      // 3. Linha divisória e rodapé institucional
      Animated.parallel([
        Animated.timing(dividerScaleX, {
          toValue: 1,
          duration: 360,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(footerOpacity, {
          toValue: 1,
          duration: 360,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(footerTranslateY, {
          toValue: 0,
          duration: 360,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),

      // 4. Pausa breve para leitura confortável da marca
      Animated.delay(850),
    ]);

    waveLoop.start();
    introSequence.start(() => {
      iniciarSaida();
    });

    return () => {
      waveLoop.stop();
      introSequence.stop();
    };
  }, []);

  const leftRotate = leftTentacleWave.interpolate({
    inputRange: [0, 1],
    outputRange: ['-3deg', '3deg'],
  });

  const rightRotate = rightTentacleWave.interpolate({
    inputRange: [0, 1],
    outputRange: ['3deg', '-3deg'],
  });

  return (
    <TouchableWithoutFeedback onPress={iniciarSaida}>
      <Animated.View style={[styles.container, { opacity: overlayOpacity }]}>
        <Animated.View
          style={[
            styles.content,
            { transform: [{ scale: contentScale }] },
          ]}
        >
          {/* Glow de fundo */}
          <Animated.View
            style={[
              styles.ambientGlow,
              {
                opacity: glowOpacity,
                transform: [{ scale: glowScale }],
              },
            ]}
          />

          {/* Selo superior */}
          <Animated.View
            style={[
              styles.badgeWrapper,
              {
                opacity: badgeOpacity,
                transform: [{ translateY: badgeTranslateY }],
              },
            ]}
          >
            <Text style={styles.badgeText}>DESENVOLVIDO POR</Text>
          </Animated.View>

          {/* Ícone Octopus em camadas animadas */}
          <View style={styles.iconStage}>
            <Animated.View
              style={[
                styles.pulseRing,
                {
                  opacity: pulseRingOpacity,
                  transform: [{ scale: pulseRingScale }],
                },
              ]}
            />

            {/* Cabeça */}
            <Animated.View
              style={[
                styles.iconLayer,
                {
                  opacity: headOpacity,
                  transform: [{ scale: headScale }],
                },
              ]}
            >
              <OctopusDevHead size={132} color="#FFFFFF" />
            </Animated.View>

            {/* Tentáculo esquerdo */}
            <Animated.View
              style={[
                styles.iconLayer,
                {
                  opacity: leftTentacleOpacity,
                  transform: [
                    { translateY: leftTentacleY },
                    { rotate: leftRotate },
                  ],
                },
              ]}
            >
              <OctopusDevTentacle size={132} part="left" color="#2EC4A6" />
            </Animated.View>

            {/* Tentáculo central */}
            <Animated.View
              style={[
                styles.iconLayer,
                {
                  opacity: centerTentacleOpacity,
                  transform: [{ translateY: centerTentacleY }],
                },
              ]}
            >
              <OctopusDevTentacle size={132} part="center" color="#2EC4A6" />
            </Animated.View>

            {/* Tentáculo direito */}
            <Animated.View
              style={[
                styles.iconLayer,
                {
                  opacity: rightTentacleOpacity,
                  transform: [
                    { translateY: rightTentacleY },
                    { rotate: rightRotate },
                  ],
                },
              ]}
            >
              <OctopusDevTentacle size={132} part="right" color="#2EC4A6" />
            </Animated.View>
          </View>

          {/* Wordmark Octopus Dev */}
          <Animated.View
            style={[
              styles.wordmarkWrapper,
              {
                opacity: wordmarkOpacity,
                transform: [{ translateY: wordmarkTranslateY }],
              },
            ]}
          >
            <OctopusDevWordmark width={240} />
          </Animated.View>

          {/* Divisor animado */}
          <Animated.View
            style={[
              styles.divider,
              { transform: [{ scaleX: dividerScaleX }] },
            ]}
          />

          {/* Rodapé da intro */}
          <Animated.View
            style={[
              styles.footerWrapper,
              {
                opacity: footerOpacity,
                transform: [{ translateY: footerTranslateY }],
              },
            ]}
          >
            <Text style={styles.appTitle}>SimulaDetran</Text>
            <Text style={styles.appSubtitle}>Tecnologia para Formação de Condutores</Text>
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0B3440',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
    elevation: 9999,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: 24,
  },
  ambientGlow: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#155E6E',
  },
  badgeWrapper: {
    marginBottom: 18,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: 'rgba(46, 196, 166, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(46, 196, 166, 0.35)',
  },
  badgeText: {
    color: '#3DDBBA',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2.2,
  },
  iconStage: {
    width: 132,
    height: 132,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconLayer: {
    position: 'absolute',
    width: 132,
    height: 132,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 2,
    borderColor: '#2EC4A6',
    top: 4,
  },
  wordmarkWrapper: {
    marginTop: 12,
    alignItems: 'center',
  },
  divider: {
    width: 72,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#2EC4A6',
    marginTop: 22,
    marginBottom: 16,
  },
  footerWrapper: {
    alignItems: 'center',
  },
  appTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  appSubtitle: {
    color: '#93C5D0',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
});
