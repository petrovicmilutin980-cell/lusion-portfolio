'use client';

import { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, useGLTF } from '@react-three/drei';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { useTransition, animated } from '@react-spring/web';

// Mock GLB file data (simulating Gen3D.pro response)
const mockGLBData = {
  url: '/models/mock-model.glb',
  name: 'AI Generated 3D Model',
  description: 'A procedurally generated 3D model created by AI'
};

// Mock API response simulation
const simulateGen3DProAPI = () => {
  return new Promise<{ success: boolean; model: typeof mockGLBData }>((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        model: mockGLBData
      });
    }, 3000);
  });
};

// Mock model component
const MockModel = () => {
  const gltf = useGLTF(mockGLBData.url);

  return (
    <primitive
      object={gltf.scene}
      scale={0.5}
      position={[0, 0, 0]}
      rotation={[0, 0, 0]}
    />
  );
};

// Load the mock model GLB
useGLTF.preload(mockGLBData.url);

const AIPrimePlayground = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedModel, setGeneratedModel] = useState<typeof mockGLBData | null>(null);
  const [droppedFile, setDroppedFile] = useState<File | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const transitions = useTransition(isGenerating, {
    from: { opacity: 0, transform: 'translateY(20px)' },
    enter: { opacity: 1, transform: 'translateY(0px)' },
    leave: { opacity: 0, transform: 'translateY(-20px)' }
  });

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const file = e.dataTransfer.files[0];
    if (file && (file.type === 'model/gltf-binary' || file.name.endsWith('.glb'))) {
      setDroppedFile(file);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setGeneratedModel(null);

    try {
      const result = await simulateGen3DProAPI();
      if (result.success) {
        setGeneratedModel(result.model);
      }
    } catch (error) {
      console.error('Failed to generate model:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-8">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h2 className="text-5xl font-light text-white mb-4">AI 3D Playground</h2>
        <p className="text-cyan-400 text-xl max-w-3xl mx-auto">
          Transform your text descriptions into immersive 3D experiences with our cutting-edge AI generator
        </p>
      </div>

      {/* 4-Step Workflow */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div className="text-center">
          <div className="w-16 h-16 bg-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4 text-black font-bold text-xl">
            1
          </div>
          <h3 className="text-white font-medium mb-2">Upload</h3>
          <p className="text-white/70 text-sm">Drag & drop an image or text prompt</p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4 text-black font-bold text-xl">
            2
          </div>
          <h3 className="text-white font-medium mb-2">Configure</h3>
          <p className="text-white/70 text-sm">Adjust style, complexity, and lighting</p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4 text-black font-bold text-xl">
            3
          </div>
          <h3 className="text-white font-medium mb-2">Generate</h3>
          <p className="text-white/70 text-sm">AI creates your 3D model</p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4 text-black font-bold text-xl">
            4
          </div>
          <h3 className="text-white font-medium mb-2">Export</h3>
          <p className="text-white/70 text-sm">Download as GLB/OBJ/STL</p>
        </div>
      </div>

      {/* Input Section */}
      <div className="max-w-4xl mx-auto mb-12">
        <div
          className="relative bg-black/50 border border-white/10 rounded-2xl p-6"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <label className="block text-white font-medium mb-3">Prompt Description</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the 3D model you want to generate... (e.g., 'a futuristic cyberpunk city with flying cars and neon lights')"
            className="w-full h-24 bg-transparent text-white border border-white/10 rounded-lg p-3 resize-none focus:border-cyan-400 focus:outline-none"
          />

          <div className="mt-4 flex justify-between items-center">
            <div className="flex items-center space-x-4">
              {droppedFile && (
                <div className="text-cyan-400 text-sm">
                  {droppedFile.name} ({Math.round(droppedFile.size / 1024)} KB)
                </div>
              )}
            </div>

            <button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              className="px-6 py-3 bg-cyan-400 text-black font-bold rounded-full hover:bg-cyan-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? 'Generating...' : 'Generate 3D Model'}
            </button>
          </div>
        </div>
      </div>

      {/* Model Preview Section */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Rendered Model */}
          <div className="bg-black/50 border border-white/10 rounded-2xl p-6">
            <h3 className="text-white font-medium mb-4">Generated 3D Model</h3>

            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
              {isGenerating ? (
                <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-cyan-400">Creating your 3D masterpiece...</p>
                  </div>
                </div>
              ) : generatedModel ? (
                <div className="h-full">
                  <Canvas shadows camera={{ position: [0, 0, 5], fov: 50 }}>
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[5, 5, 5]} intensity={1} />
                    <Environment preset="city" />

                    <MockModel />

                    <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
                  </Canvas>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <p className="text-white/50 text-center">No model generated yet. Enter a prompt and click "Generate"</p>
                </div>
              )}
            </div>
          </div>

          {/* Model Details */}
          <div className="bg-black/50 border border-white/10 rounded-2xl p-6">
            <h3 className="text-white font-medium mb-4">Model Details</h3>

            {generatedModel ? (
              <div className="space-y-4">
                <div>
                  <h4 className="text-white font-medium mb-2">{generatedModel.name}</h4>
                  <p className="text-white/70 text-sm mb-4">{generatedModel.description}</p>

                  <div className="flex items-center space-x-2 mb-4">
                    <span className="px-3 py-1 bg-cyan-400 text-black text-xs font-bold rounded-full">GLB</span>
                    <span className="px-3 py-1 bg-cyan-400 text-black text-xs font-bold rounded-full">OBJ</span>
                    <span className="px-3 py-1 bg-cyan-400 text-black text-xs font-bold rounded-full">STL</span>
                  </div>

                  <div className="flex space-x-3">
                    <button className="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-medium rounded-lg hover:from-cyan-300 hover:to-blue-400 transition-all">
                      Download GLB
                    </button>
                    <button className="px-4 py-2 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition-all">
                      View in Browser
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-white/50 py-8">
                <p>No model generated yet</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Testimonials Carousel */}
      <div className="max-w-6xl mx-auto mt-16">
        <h3 className="text-3xl font-light text-white text-center mb-12">What Our Users Say</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-black/50 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-cyan-400 rounded-full flex items-center justify-center text-black font-bold">{i}</div>
                <div className="ml-4">
                  <h4 className="text-white font-medium">User {i}</h4>
                  <p className="text-cyan-400 text-sm">Creative Director</p>
                </div>
              </div>

              <p className="text-white/70 italic">"This tool transformed my workflow. I can now generate complex 3D assets in seconds instead of days. The quality is stunning."
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="max-w-4xl mx-auto mt-16">
        <h3 className="text-3xl font-light text-white text-center mb-12">Frequently Asked Questions</h3>

        <div className="space-y-4">
          {[
            {
              question: 'What file formats are supported for export?',
              answer: 'You can export your generated 3D models in GLB, OBJ, and STL formats. GLB is recommended for best compatibility with most 3D applications.'
            },
            {
              question: 'How long does it take to generate a model?',
              answer: 'Most models are generated within 2-5 seconds. Complex models with high detail may take up to 10 seconds. The system is continuously optimized for speed.'
            },
            {
              question: 'Can I use these models commercially?',
              answer: 'Yes! All models generated through this platform can be used for commercial purposes without additional licensing fees. Attribution is appreciated but not required.'
            },
            {
              question: 'How does the AI understand my text prompts?',
              answer: 'Our AI model is trained on millions of 3D models paired with descriptive text. It understands relationships between geometry, materials, lighting, and textual descriptions to create accurate 3D representations.'
            },
            {
              question: 'What are the model complexity limits?',
              answer: 'The system automatically optimizes models based on complexity. Simple models (low poly) are prioritized for speed, while complex models (high poly) are processed with enhanced detail. There is a default polycount limit of 100K vertices.'
            },
            {
              question: 'Is my data secure?',
              answer: 'Yes. All prompts and generated models are processed on secure servers. We do not store your prompts or models beyond the session. Generated models are only available for download during your active session.'
            }
          ].map((faq, index) => (
            <div key={index} className="bg-black/50 border border-white/10 rounded-2xl p-6">
              <h4 className="text-white font-medium mb-3">{faq.question}</h4>
              <p className="text-white/70">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Powered By Badge */}
      <div className="text-center mt-16">
        <div className="inline-flex items-center bg-black/80 backdrop-blur-md border border-cyan-400/30 rounded-full px-4 py-2">
          <span className="text-cyan-400 font-medium">Powered by</span>
          <a
            href="https://gen3d.pro?ref=threejsresources"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 text-white font-bold hover:text-cyan-400 transition-colors"
          >
            Gen3D.pro
          </a>
          <span className="text-cyan-400/50 ml-1">•</span>
          <span className="ml-1 text-white/70 text-sm">AI 3D Generation</span>
        </div>
      </div>
    </div>
  );
};

export default AIPrimePlayground;