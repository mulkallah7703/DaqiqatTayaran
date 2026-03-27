import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useRTL } from '../../hooks/useRTL';
import logodaq from '../../images/logodaq.png';

const ExecutiveHero = () => {
  const { t } = useTranslation();
  const { isRTL } = useRTL();
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: { xs: 'min(100dvh, 920px)', md: 'min(100vh, 960px)' },
        width: '100%',
        overflow: 'hidden',
        py: { xs: 4, md: 6 },
      }}
    >
      {/* Hero background video */}
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
        }}
      >
        <source src="/SITEV03.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay for text readability and cinematic look */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.55)',
          zIndex: 1,
        }}
      />

      <Container
        maxWidth="xl"
        sx={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Vertical float: logo + subtitle move together */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ willChange: 'transform' }}
          >
            <Box
              className="hero-content"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                /* LTR layout keeps logo + text stacked on the same vertical axis; dir on text handles Arabic */
                direction: 'ltr',
                width: '100%',
                maxWidth: 800,
                mx: 'auto',
              }}
            >
              <div className="hero-center-group">
                <Box
                  component="h1"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    m: 0,
                    p: 0,
                    width: '100%',
                    position: 'static',
                  }}
                >
                  <Box
                    component="img"
                    src={logodaq}
                    alt={`${t('hero.title')} ${t('hero.titleHighlight')}`}
                    sx={{
                      width: { xs: 80, sm: 100, md: 120 },
                      height: { xs: 80, sm: 100, md: 120 },
                      flexShrink: 0,
                      display: 'block',
                      borderRadius: '50%',
                      border: '2px solid rgb(230, 126, 34)',
                      objectFit: 'cover',
                      boxSizing: 'border-box',
                    }}
                  />
                </Box>
                <Typography
                  variant="body1"
                  component="p"
                  dir={isRTL ? 'rtl' : 'ltr'}
                  align="center"
                  sx={{
                    m: 0,
                    position: 'static',
                    left: 'auto',
                    right: 'auto',
                    width: '100%',
                    maxWidth: { xs: '100%', sm: '90%', md: 720 },
                    textAlign: 'center',
                    lineHeight: { xs: 1.65, md: 1.7 },
                    fontSize: { xs: '1.25rem', sm: '1.38rem', md: '1.52rem' },
                    fontWeight: 700,
                    color: 'rgba(255, 255, 255, 0.98)',
                    textShadow:
                      '0 1px 2px rgba(0, 0, 0, 0.85), 0 2px 12px rgba(0, 0, 0, 0.55)',
                  }}
                >
                  {t('hero.subtitleLine1')}
                </Typography>
              </div>

              <div className="hero-subtitle-wrapper">
                <Typography
                  variant="body1"
                  component="p"
                  className="hero-subtitle"
                  dir={isRTL ? 'rtl' : 'ltr'}
                  align="center"
                  sx={{
                    m: 0,
                    fontSize: { xs: '1.25rem', sm: '1.38rem', md: '1.52rem' },
                    fontWeight: 700,
                    color: 'rgba(255, 255, 255, 0.98)',
                    textShadow:
                      '0 1px 2px rgba(0, 0, 0, 0.85), 0 2px 12px rgba(0, 0, 0, 0.55)',
                  }}
                >
                  {t('hero.subtitleLine2')}
                </Typography>
              </div>
            </Box>
          </motion.div>
        </motion.div>
      </Container>
    </Box>
  );
};

export default ExecutiveHero;
