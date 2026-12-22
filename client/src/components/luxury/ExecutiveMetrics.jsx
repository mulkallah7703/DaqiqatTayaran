import React, { useEffect, useState, useMemo } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useRTL } from '../../hooks/useRTL';

const ACCENT_COLOR = 'rgb(230, 126, 34)';

const ExecutiveMetrics = () => {
  const { t } = useTranslation();
  const { isRTL } = useRTL();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  // Live social totals from the analyser (via our own backend). Refreshes automatically every 6 hours.
  const [social, setSocial] = useState(null);
  const [socialLoaded, setSocialLoaded] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch('/api/social-stats', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (!cancelled && data && data.available) setSocial(data);
        }
      } catch (err) {
        // keep the last numbers on screen
      } finally {
        if (!cancelled) setSocialLoaded(true);
      }
    };
    load();
    const id = setInterval(load, 6 * 60 * 60 * 1000);
    return () => { cancelled = true; clearInterval(id); };
  }, []);
  const live = (key) => (social && typeof social[key] === 'number' ? social[key] : null);

  const metrics = useMemo(() => ([
    {
      value: live('views'),
      suffix: '',
      label: t('executiveMetrics.totalViews'),
      description: t('executiveMetrics.totalViewsDescription'),
      color: ACCENT_COLOR,
    },
    {
      value: live('reach'),
      suffix: '',
      label: t('executiveMetrics.totalReach'),
      description: t('executiveMetrics.totalReachDescription'),
      color: ACCENT_COLOR,
    },
    {
      value: live('likes'),
      suffix: '',
      label: t('executiveMetrics.totalLikes'),
      description: t('executiveMetrics.totalLikesDescription'),
      color: ACCENT_COLOR,
    },
    {
      value: live('comments'),
      suffix: '',
      label: t('executiveMetrics.totalComments'),
      description: t('executiveMetrics.totalCommentsDescription'),
      color: ACCENT_COLOR,
    },
    {
      value: live('interactions'),
      suffix: '',
      label: t('executiveMetrics.totalInteractions'),
      description: t('executiveMetrics.totalInteractionsDescription'),
      color: ACCENT_COLOR,
    },
    {
      value: 100,
      suffix: '+',
      label: t('executiveMetrics.successRate'),
      description: t('executiveMetrics.successDescription'),
      color: ACCENT_COLOR,
    },
  ]), [t, social]);

  const AnimatedCounter = ({ value, suffix, isVisible, delay = 0 }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!isVisible || value === null || value === undefined) return;

      const timer = setTimeout(() => {
        const duration = 2000;
        const steps = 60;
        const increment = value / steps;
        let current = 0;

        const counter = setInterval(() => {
          current += increment;
          if (current >= value) {
            setCount(value);
            clearInterval(counter);
          } else {
            setCount(Math.floor(current));
          }
        }, duration / steps);

        return () => clearInterval(counter);
      }, delay);

      return () => clearTimeout(timer);
    }, [isVisible, value, delay]);

    return (
      <Typography
        variant="h2"
        sx={{
          fontWeight: 800,
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          lineHeight: 1,
          background: 'linear-gradient(135deg, rgb(245, 243, 238) 0%, rgb(245, 243, 238) 100%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {value === null || value === undefined ? '—' : count.toLocaleString('en-US')}{value === null || value === undefined ? '' : suffix}
      </Typography>
    );
  };

  return (
    <Box
      ref={ref}
      sx={{
        mt: { xs: 2, md: 3 },
        py: { xs: 3, sm: 4, md: 5 },
        position: 'relative',
        background: 'linear-gradient(180deg, rgba(11, 11, 11, 1) 0%, rgba(11, 11, 11, 1) 100%)',
        overflow: 'hidden',
        zIndex: 1,
      }}
    >
      {/* Background Elements */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(ellipse at center, rgba(230, 126, 34, 0.03) 0%, transparent 70%)',
        }}
      />

      {/* Animated Grid Pattern */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.1,
          backgroundImage: `
            linear-gradient(rgba(230, 126, 34, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(230, 126, 34, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'gridMove 20s linear infinite',
          '@keyframes gridMove': {
            '0%': { transform: 'translate(0, 0)' },
            '100%': { transform: 'translate(50px, 50px)' },
          },
        }}
      />

      <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Box sx={{
            textAlign: 'center',
            mb: { xs: 5, md: 6 },
            direction: isRTL ? 'rtl' : 'ltr',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}>
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                mx: 'auto',
                maxWidth: 720,
                background: 'radial-gradient(circle at top center, rgba(230, 126, 34, 0.18) 0%, transparent 65%)',
                filter: 'blur(24px)',
                zIndex: 0,
              }}
            />
            <Typography
              variant="h2"
              sx={{
                mb: 3,
                maxWidth: 820,
                mx: 'auto',
                fontWeight: 700,
                lineHeight: 1.15,
                position: 'relative',
                zIndex: 1,
                textAlign: 'center',
              }}
            >
              {t('executiveMetrics.mainTitle')}
              <Box component="span" sx={{
                background: 'linear-gradient(135deg, rgb(230, 126, 34) 0%, rgb(230, 126, 34) 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                ml: isRTL ? 0 : 2,
                mr: isRTL ? 2 : 0,
                display: 'inline-block',
              }}>
                {t('executiveMetrics.mainTitleHighlight')}
              </Box>
            </Typography>
            <Box
              sx={{
                width: 140,
                height: 2,
                mx: 'auto',
                mb: 3,
                background: 'linear-gradient(90deg, rgba(230, 126, 34, 0.9) 0%, transparent 100%)',
                position: 'relative',
                zIndex: 1,
              }}
            />
            <Typography
              variant="h6"
              sx={{
                color: '#EAEAEA',
                maxWidth: 640,
                mx: 'auto',
                lineHeight: 1.85,
                position: 'relative',
                zIndex: 1,
                textAlign: 'center',
              }}
            >
              {t('executiveMetrics.description')}
            </Typography>
          </Box>
        </motion.div>

        {/* Metrics Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, minmax(0, 1fr))',
              lg: 'repeat(3, minmax(0, 1fr))',
            },
            gap: { xs: 3, sm: 3, md: 4 },
            maxWidth: 1200,
            mx: 'auto',
          }}
        >
          {metrics.map((metric, index) => (
            <Box
              key={metric.label}
              component={motion.div}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: 0.8,
                ease: "easeOut",
                delay: index * 0.1
              }}
              sx={{ display: 'flex' }}
            >
              <Box
                sx={{
                  p: { xs: 3, md: 4 },
                  height: '100%',
                  width: '100%',
                  background: 'linear-gradient(145deg, rgba(11, 11, 11, 0.8) 0%, rgba(11, 11, 11, 0.6) 100%)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(230, 126, 34, 0.2)',
                  borderRadius: 3,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: 'linear-gradient(90deg, rgb(230, 126, 34) 0%, transparent 100%)',
                  },
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    border: '1px solid rgba(230, 126, 34, 0.4)',
                    boxShadow: '0 20px 40px rgba(230, 126, 34, 0.2)',
                    '&::after': {
                      opacity: 1,
                    },
                  },
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'radial-gradient(circle at center, rgba(230, 126, 34, 0.1) 0%, transparent 70%)',
                    opacity: 0,
                    transition: 'opacity 0.4s ease',
                  },
                }}
              >
                <Box sx={{ position: 'relative', zIndex: 1 }}>
                  {/* Metric Value */}
                  <Box sx={{
                    mb: 2,
                    textAlign: isRTL ? 'right' : 'left',
                  }}>
                    <AnimatedCounter
                      value={metric.value}
                      suffix={metric.suffix}
                      isVisible={isInView}
                      delay={index * 100}
                    />
                  </Box>

                  {/* Metric Label */}
                  <Typography
                    variant="h6"
                    sx={{
                      mb: 1,
                      fontWeight: 600,
                      color: 'rgb(245, 243, 238)',
                    }}
                  >
                    {metric.label}
                  </Typography>

                  {/* Metric Description */}
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#EAEAEA',
                      lineHeight: 1.6,
                    }}
                  >
                    {metric.description}
                  </Typography>

                  {/* Decorative Element */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 16,
                      right: isRTL ? 'auto' : 16,
                      left: isRTL ? 16 : 'auto',
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: 'radial-gradient(circle, rgba(230, 126, 34, 0.3) 0%, transparent 70%)',
                      border: '1px solid rgba(230, 126, 34, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: 'rgb(230, 126, 34)',
                        animation: 'pulse 2s infinite',
                        '@keyframes pulse': {
                          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
                          '50%': { opacity: 0.7, transform: 'scale(1.2)' },
                        },
                      }}
                    />
                  </Box>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Bottom Insight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
        >
          <Box
            sx={{
              mt: 10,
              p: 6,
              textAlign: 'center',
              background: 'linear-gradient(135deg, rgba(230, 126, 34, 0.1) 0%, rgba(230, 126, 34, 0.1) 100%)',
              border: '1px solid rgba(230, 126, 34, 0.2)',
              borderRadius: 4,
              backdropFilter: 'blur(20px)',
              direction: isRTL ? 'rtl' : 'ltr',
            }}
          >
            <Typography
              variant="h5"
              sx={{
                mb: 2,
                fontWeight: 600,
                background: 'linear-gradient(135deg, rgb(230, 126, 34) 0%, rgb(230, 126, 34) 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {t('executiveMetrics.bottomTitle')}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: 'rgb(245, 243, 238)',
                maxWidth: 800,
                mx: 'auto',
                lineHeight: 1.7,
              }}
            >
              {t('executiveMetrics.bottomDescription')}
            </Typography>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default React.memo(ExecutiveMetrics);
