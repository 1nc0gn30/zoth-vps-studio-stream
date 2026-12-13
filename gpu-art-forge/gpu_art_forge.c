/*
 * Zoth NVIDIA Hardware GPU Digital Art Forge (EGL Device + OpenGL 3.3 Core GLSL Fragment Shaders)
 * Zero external dev headers required — dynamically resolves libEGL.so.1 & libGL.so.1 at runtime.
 * Directly targets NVIDIA hardware GPU (e.g. Quadro P1000) headless offscreen PBuffer/FBO to render
 * ultra-crisp 1280x720 raymarched 3D digital art stills and seamless animated frame sequences.
 *
 * Usage:
 *   ./gpu_art_forge <shader.frag> <width> <height> <frames> <out_raw_rgba_dir_or_file>
 */
#define _GNU_SOURCE
#include <dlfcn.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

typedef int32_t EGLint;
typedef unsigned int EGLBoolean;
typedef unsigned int EGLenum;
typedef void *EGLDisplay;
typedef void *EGLConfig;
typedef void *EGLSurface;
typedef void *EGLContext;
typedef void *EGLDeviceEXT;

typedef unsigned int GLenum;
typedef unsigned int GLuint;
typedef int GLint;
typedef int GLsizei;
typedef char GLchar;
typedef float GLfloat;
typedef unsigned char GLubyte;

#define EGL_NO_DISPLAY ((EGLDisplay)0)
#define EGL_NO_SURFACE ((EGLSurface)0)
#define EGL_NO_CONTEXT ((EGLContext)0)
#define EGL_NONE 0x3038
#define EGL_SURFACE_TYPE 0x3033
#define EGL_PBUFFER_BIT 0x0001
#define EGL_BLUE_SIZE 0x3022
#define EGL_GREEN_SIZE 0x3023
#define EGL_RED_SIZE 0x3024
#define EGL_ALPHA_SIZE 0x3021
#define EGL_RENDERABLE_TYPE 0x3040
#define EGL_OPENGL_BIT 0x0008
#define EGL_OPENGL_API 0x30A2
#define EGL_WIDTH 0x3057
#define EGL_HEIGHT 0x3056
#define EGL_PLATFORM_DEVICE_EXT 0x313F
#define EGL_CONTEXT_MAJOR_VERSION 0x3098
#define EGL_CONTEXT_MINOR_VERSION 0x3099

#define GL_VENDOR 0x1F00
#define GL_RENDERER 0x1F01
#define GL_VERSION 0x1F02
#define GL_VERTEX_SHADER 0x8B31
#define GL_FRAGMENT_SHADER 0x8B30
#define GL_COMPILE_STATUS 0x8B81
#define GL_LINK_STATUS 0x8B82
#define GL_TRIANGLES 0x0004
#define GL_RGBA 0x1908
#define GL_UNSIGNED_BYTE 0x1401
#define GL_COLOR_BUFFER_BIT 0x00004000

static char *read_file_text(const char *path) {
  FILE *f = fopen(path, "rb");
  if (!f) return NULL;
  fseek(f, 0, SEEK_END);
  long len = ftell(f);
  fseek(f, 0, SEEK_SET);
  char *buf = (char *)malloc((size_t)len + 1);
  if (!buf) { fclose(f); return NULL; }
  if (fread(buf, 1, (size_t)len, f) != (size_t)len) { free(buf); fclose(f); return NULL; }
  buf[len] = '\0';
  fclose(f);
  return buf;
}

static const char *VERT_SRC =
  "#version 330 core\n"
  "out vec2 vUV;\n"
  "void main() {\n"
  "  vec2 pos[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\n"
  "  vUV = pos[gl_VertexID] * 0.5 + 0.5;\n"
  "  gl_Position = vec4(pos[gl_VertexID], 0.0, 1.0);\n"
  "}\n";

int main(int argc, char **argv) {
  if (argc < 6) {
    fprintf(stderr, "Usage: %s <frag.glsl> <w> <h> <frames> <out.rgba>\n", argv[0]);
    return 1;
  }
  const char *frag_path = argv[1];
  int W = atoi(argv[2]);
  int H = atoi(argv[3]);
  int FRAMES = atoi(argv[4]);
  const char *out_path = argv[5];

  char *frag_src = read_file_text(frag_path);
  if (!frag_src) { fprintf(stderr, "Cannot read shader: %s\n", frag_path); return 2; }

  void *libegl = dlopen("libEGL.so.1", RTLD_LAZY | RTLD_GLOBAL);
  void *libgl = dlopen("libGL.so.1", RTLD_LAZY | RTLD_GLOBAL);
  if (!libegl || !libgl) { fprintf(stderr, "dlopen failed: %s\n", dlerror()); return 3; }

  typedef void *(*PFN_eglGetProcAddress)(const char *);
  typedef EGLBoolean (*PFN_eglQueryDevicesEXT)(EGLint, EGLDeviceEXT *, EGLint *);
  typedef EGLDisplay (*PFN_eglGetPlatformDisplayEXT)(EGLenum, void *, const EGLint *);
  typedef EGLBoolean (*PFN_eglInitialize)(EGLDisplay, EGLint *, EGLint *);
  typedef EGLBoolean (*PFN_eglBindAPI)(EGLenum);
  typedef EGLBoolean (*PFN_eglChooseConfig)(EGLDisplay, const EGLint *, EGLConfig *, EGLint, EGLint *);
  typedef EGLSurface (*PFN_eglCreatePbufferSurface)(EGLDisplay, EGLConfig, const EGLint *);
  typedef EGLContext (*PFN_eglCreateContext)(EGLDisplay, EGLConfig, EGLContext, const EGLint *);
  typedef EGLBoolean (*PFN_eglMakeCurrent)(EGLDisplay, EGLSurface, EGLSurface, EGLContext);
  typedef EGLBoolean (*PFN_eglTerminate)(EGLDisplay);

  PFN_eglGetProcAddress eglGetProcAddress = dlsym(libegl, "eglGetProcAddress");
  PFN_eglInitialize eglInitialize = dlsym(libegl, "eglInitialize");
  PFN_eglBindAPI eglBindAPI = dlsym(libegl, "eglBindAPI");
  PFN_eglChooseConfig eglChooseConfig = dlsym(libegl, "eglChooseConfig");
  PFN_eglCreatePbufferSurface eglCreatePbufferSurface = dlsym(libegl, "eglCreatePbufferSurface");
  PFN_eglCreateContext eglCreateContext = dlsym(libegl, "eglCreateContext");
  PFN_eglMakeCurrent eglMakeCurrent = dlsym(libegl, "eglMakeCurrent");
  PFN_eglTerminate eglTerminate = dlsym(libegl, "eglTerminate");
  PFN_eglQueryDevicesEXT eglQueryDevicesEXT = eglGetProcAddress("eglQueryDevicesEXT");
  PFN_eglGetPlatformDisplayEXT eglGetPlatformDisplayEXT = eglGetProcAddress("eglGetPlatformDisplayEXT");

  if (!eglQueryDevicesEXT || !eglGetPlatformDisplayEXT) {
    fprintf(stderr, "EGL_EXT_device_enumeration unavailable\n");
    return 4;
  }

  EGLDeviceEXT devs[16];
  EGLint num_devs = 0;
  eglQueryDevicesEXT(16, devs, &num_devs);
  if (num_devs <= 0) { fprintf(stderr, "No EGL devices found\n"); return 5; }

  EGLDisplay dpy = EGL_NO_DISPLAY;
  EGLSurface surf = EGL_NO_SURFACE;
  EGLContext ctx = EGL_NO_CONTEXT;

  typedef const GLubyte *(*PFN_glGetString)(GLenum);
  PFN_glGetString glGetString = dlsym(libgl, "glGetString");

  /* Try each EGL device and prefer NVIDIA hardware GPU */
  for (int pass = 0; pass < 2 && ctx == EGL_NO_CONTEXT; pass++) {
    for (int i = 0; i < num_devs; i++) {
      EGLDisplay try_dpy = eglGetPlatformDisplayEXT(EGL_PLATFORM_DEVICE_EXT, devs[i], NULL);
      if (try_dpy == EGL_NO_DISPLAY) continue;
      EGLint maj = 0, min = 0;
      if (!eglInitialize(try_dpy, &maj, &min)) continue;
      if (!eglBindAPI(EGL_OPENGL_API)) { eglTerminate(try_dpy); continue; }
      EGLint cfg_attrs[] = {
        EGL_SURFACE_TYPE, EGL_PBUFFER_BIT,
        EGL_RED_SIZE, 8, EGL_GREEN_SIZE, 8, EGL_BLUE_SIZE, 8, EGL_ALPHA_SIZE, 8,
        EGL_RENDERABLE_TYPE, EGL_OPENGL_BIT,
        EGL_NONE
      };
      EGLConfig cfg = NULL;
      EGLint ncfg = 0;
      if (!eglChooseConfig(try_dpy, cfg_attrs, &cfg, 1, &ncfg) || ncfg < 1) {
        /* Fallback: surfaceless config (NVIDIA headless FBO mode) */
        EGLint sf_attrs[] = { EGL_RENDERABLE_TYPE, EGL_OPENGL_BIT, EGL_NONE };
        if (!eglChooseConfig(try_dpy, sf_attrs, &cfg, 1, &ncfg) || ncfg < 1) { eglTerminate(try_dpy); continue; }
      }
      EGLint pb_attrs[] = { EGL_WIDTH, W, EGL_HEIGHT, H, EGL_NONE };
      EGLSurface try_surf = eglCreatePbufferSurface(try_dpy, cfg, pb_attrs);
      EGLContext try_ctx = eglCreateContext(try_dpy, cfg, EGL_NO_CONTEXT, NULL);
      if (!try_ctx) { eglTerminate(try_dpy); continue; }
      if (!eglMakeCurrent(try_dpy, try_surf ? try_surf : EGL_NO_SURFACE, try_surf ? try_surf : EGL_NO_SURFACE, try_ctx)) {
        eglTerminate(try_dpy);
        continue;
      }
      const char *rend = (const char *)glGetString(GL_RENDERER);
      const char *vend = (const char *)glGetString(GL_VENDOR);
      int is_nv = (vend && strstr(vend, "NVIDIA")) || (rend && (strstr(rend, "Quadro") || strstr(rend, "NVIDIA") || strstr(rend, "GeForce")));
      if (pass == 0 && !is_nv) {
        eglMakeCurrent(try_dpy, EGL_NO_SURFACE, EGL_NO_SURFACE, EGL_NO_CONTEXT);
        eglTerminate(try_dpy);
        continue;
      }
      dpy = try_dpy; surf = try_surf; ctx = try_ctx;
      fprintf(stdout, "GPU_VENDOR=%s\nGPU_RENDERER=%s\nGL_VERSION=%s\n",
              vend ? vend : "unknown", rend ? rend : "unknown", (const char *)glGetString(GL_VERSION));
      break;
    }
  }
  if (ctx == EGL_NO_CONTEXT) { fprintf(stderr, "Failed to create EGL OpenGL 3.3 context\n"); return 6; }

  typedef void (*PFN_glViewport)(GLint, GLint, GLsizei, GLsizei);
  typedef void (*PFN_glClear)(GLenum);
  typedef GLuint (*PFN_glCreateShader)(GLenum);
  typedef void (*PFN_glShaderSource)(GLuint, GLsizei, const GLchar *const *, const GLint *);
  typedef void (*PFN_glCompileShader)(GLuint);
  typedef void (*PFN_glGetShaderiv)(GLuint, GLenum, GLint *);
  typedef void (*PFN_glGetShaderInfoLog)(GLuint, GLsizei, GLsizei *, GLchar *);
  typedef GLuint (*PFN_glCreateProgram)(void);
  typedef void (*PFN_glAttachShader)(GLuint, GLuint);
  typedef void (*PFN_glLinkProgram)(GLuint);
  typedef void (*PFN_glGetProgramiv)(GLuint, GLenum, GLint *);
  typedef void (*PFN_glGetProgramInfoLog)(GLuint, GLsizei, GLsizei *, GLchar *);
  typedef void (*PFN_glUseProgram)(GLuint);
  typedef GLint (*PFN_glGetUniformLocation)(GLuint, const GLchar *);
  typedef void (*PFN_glUniform1f)(GLint, GLfloat);
  typedef void (*PFN_glUniform2f)(GLint, GLfloat, GLfloat);
  typedef void (*PFN_glGenVertexArrays)(GLsizei, GLuint *);
  typedef void (*PFN_glBindVertexArray)(GLuint);
  typedef void (*PFN_glDrawArrays)(GLenum, GLint, GLsizei);
  typedef void (*PFN_glFinish)(void);
  typedef void (*PFN_glReadPixels)(GLint, GLint, GLsizei, GLsizei, GLenum, GLenum, void *);

  #define LOAD_GL(name) PFN_##name name = (PFN_##name)eglGetProcAddress(#name); if (!name) name = (PFN_##name)dlsym(libgl, #name)
  LOAD_GL(glViewport); LOAD_GL(glClear); LOAD_GL(glCreateShader); LOAD_GL(glShaderSource);
  LOAD_GL(glCompileShader); LOAD_GL(glGetShaderiv); LOAD_GL(glGetShaderInfoLog);
  LOAD_GL(glCreateProgram); LOAD_GL(glAttachShader); LOAD_GL(glLinkProgram);
  LOAD_GL(glGetProgramiv); LOAD_GL(glGetProgramInfoLog); LOAD_GL(glUseProgram);
  LOAD_GL(glGetUniformLocation); LOAD_GL(glUniform1f); LOAD_GL(glUniform2f);
  LOAD_GL(glGenVertexArrays); LOAD_GL(glBindVertexArray); LOAD_GL(glDrawArrays);
  LOAD_GL(glFinish); LOAD_GL(glReadPixels);

  GLuint vs = glCreateShader(GL_VERTEX_SHADER);
  glShaderSource(vs, 1, &VERT_SRC, NULL);
  glCompileShader(vs);
  GLint ok = 0;
  glGetShaderiv(vs, GL_COMPILE_STATUS, &ok);
  if (!ok) { char log[1024]; glGetShaderInfoLog(vs, 1024, NULL, log); fprintf(stderr, "VS err: %s\n", log); return 7; }

  GLuint fs = glCreateShader(GL_FRAGMENT_SHADER);
  const GLchar *fsrc = frag_src;
  glShaderSource(fs, 1, &fsrc, NULL);
  glCompileShader(fs);
  glGetShaderiv(fs, GL_COMPILE_STATUS, &ok);
  if (!ok) { char log[2048]; glGetShaderInfoLog(fs, 2048, NULL, log); fprintf(stderr, "FS err: %s\n", log); return 8; }

  GLuint prog = glCreateProgram();
  glAttachShader(prog, vs);
  glAttachShader(prog, fs);
  glLinkProgram(prog);
  glGetProgramiv(prog, GL_LINK_STATUS, &ok);
  if (!ok) { char log[1024]; glGetProgramInfoLog(prog, 1024, NULL, log); fprintf(stderr, "Link err: %s\n", log); return 9; }

  GLuint vao = 0;
  glGenVertexArrays(1, &vao);
  glBindVertexArray(vao);
  glUseProgram(prog);
  glViewport(0, 0, W, H);

  GLint uRes = glGetUniformLocation(prog, "uRes");
  GLint uPhase = glGetUniformLocation(prog, "uPhase");

  size_t frame_bytes = (size_t)W * (size_t)H * 4;
  uint8_t *pixels = (uint8_t *)malloc(frame_bytes);
  uint8_t *flipped = (uint8_t *)malloc(frame_bytes);
  FILE *out = fopen(out_path, "wb");
  if (!out) { fprintf(stderr, "Cannot open output: %s\n", out_path); return 10; }

  struct timespec t0, t1;
  clock_gettime(CLOCK_MONOTONIC, &t0);

  for (int f = 0; f < FRAMES; f++) {
    float phase = (FRAMES > 1) ? ((float)f / (float)FRAMES) : 0.0f;
    if (uRes >= 0) glUniform2f(uRes, (float)W, (float)H);
    if (uPhase >= 0) glUniform1f(uPhase, phase);
    glClear(GL_COLOR_BUFFER_BIT);
    glDrawArrays(GL_TRIANGLES, 0, 3);
    glFinish();
    glReadPixels(0, 0, W, H, GL_RGBA, GL_UNSIGNED_BYTE, pixels);
    /* Flip Y for top-down image encoding */
    size_t row = (size_t)W * 4;
    for (int y = 0; y < H; y++) {
      memcpy(flipped + (size_t)(H - 1 - y) * row, pixels + (size_t)y * row, row);
    }
    fwrite(flipped, 1, frame_bytes, out);
  }
  fclose(out);

  clock_gettime(CLOCK_MONOTONIC, &t1);
  double ms = ((t1.tv_sec - t0.tv_sec) * 1000.0) + ((t1.tv_nsec - t0.tv_nsec) / 1e6);
  fprintf(stdout, "RENDER_OK frames=%d size=%dx%d ms=%.1f\n", FRAMES, W, H, ms);

  free(pixels);
  free(flipped);
  free(frag_src);
  eglMakeCurrent(dpy, EGL_NO_SURFACE, EGL_NO_SURFACE, EGL_NO_CONTEXT);
  eglTerminate(dpy);
  return 0;
}
