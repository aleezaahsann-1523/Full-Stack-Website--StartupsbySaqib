import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";
import * as THREE from "three";

export default function FloatingCamera() {
  const mountRef = useRef<HTMLDivElement>(null);
  const flashOverlayRef = useRef<HTMLDivElement>(null);

  // References for dynamic refraction values
  const glassRefractor1Ref = useRef<THREE.Mesh | null>(null);
  const glassRefractor2Ref = useRef<THREE.Mesh | null>(null);
  const particleGroupRef = useRef<THREE.Points | null>(null);

  // Mouse tilt variables
  const mouseRef = useRef({ x: 0, y: 0 });
  const isHoveringRef = useRef(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    // Normalize coordinates from -0.5 to 0.5
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseRef.current = { x, y };
    isHoveringRef.current = true;
  };

  const handleMouseLeave = () => {
    isHoveringRef.current = false;
    mouseRef.current = { x: 0, y: 0 };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 0) return;
    const touch = e.touches[0];
    const rect = e.currentTarget.getBoundingClientRect();
    // Normalize coordinates from -0.5 to 0.5
    const x = (touch.clientX - rect.left) / rect.width - 0.5;
    const y = (touch.clientY - rect.top) / rect.height - 0.5;
    mouseRef.current = { x, y };
    isHoveringRef.current = true;
  };

  const handleTouchEnd = () => {
    isHoveringRef.current = false;
    mouseRef.current = { x: 0, y: 0 };
  };

  useEffect(() => {
    if (!mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth || 450;
    const height = container.clientHeight || 550;

    // 1. Scene Setup with Atmospheric Studio Charcoal Mist
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x111111, 0.04);

    // 2. Camera Setup (Luxury, Telephoto Lens Perspective to avoid distortion)
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 5.0); // Perfect framing

    // 3. WebGL Renderer with Extended Color Depth, Shadows, and High Exposure
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setClearColor(0x000000, 0); // Guarantee complete transparency so it blends into the page's natural background
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    // Boost exposure by over 35% on the camera and equipment as requested (Standard is 1.25, we use 1.72)
    renderer.toneMappingExposure = 1.72; 
    container.appendChild(renderer.domElement);

    // 4. Main Interactive Group (Holds camera + tripod head connected as one body)
    const actionGroup = new THREE.Group();
    // Shift slightly right to create elegant visual margin-left in the hero catalog layout
    actionGroup.position.set(0.20, -0.06, 0); 
    scene.add(actionGroup);

    // Inner rotation offset group
    const innerOffsetGroup = new THREE.Group();
    actionGroup.add(innerOffsetGroup);

    // -----------------------------------------------------------------
    //   PROCEDURAL HIGH-FIDELITY GRAIN & LEATHERETTE TEXTURE ENGINES
    // -----------------------------------------------------------------
    const createNoiseTexture = (size = 128, repeatScale = 8.0, opacityVal = 0.5) => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      // Fill with base mid-gray
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, size, size);

      // Distribute procedural noise random clusters
      const imgData = ctx.createImageData(size, size);
      for (let i = 0; i < imgData.data.length; i += 4) {
        const noise = Math.floor((Math.random() - 0.5) * 64 + 128);
        imgData.data[i] = noise;
        imgData.data[i + 1] = noise;
        imgData.data[i + 2] = noise;
        imgData.data[i + 3] = Math.floor(opacityVal * 255);
      }
      ctx.putImageData(imgData, 0, 0);

      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(repeatScale, repeatScale);
      return texture;
    };

    // Fine matte composite paint bump-map and tactile grip bump-map
    const finePaintBump = createNoiseTexture(64, 12, 0.35);
    const leatherGripBump = createNoiseTexture(128, 6, 0.85);

    // -----------------------------------------------------------------
    //   PREMIUM PBR MATERIALS SETUP WITH REFLECTIVE GLASS & METALS
    // -----------------------------------------------------------------
    
    // Matte physical black composite paint for Sony body
    const sonyMatteBlackMaterial = new THREE.MeshStandardMaterial({
      color: 0x141416,
      roughness: 0.64,
      metalness: 0.28,
      bumpMap: finePaintBump || undefined,
      bumpScale: 0.003,
    });

    // Highly textured tactile camera grip panel leatherette material
    const cameraLeatheretteMaterial = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      roughness: 0.86,
      metalness: 0.12,
      bumpMap: leatherGripBump || undefined,
      bumpScale: 0.008,
    });

    // Brilliant sparkling high-grade silver alloy chrome for metal locks, levers, gears
    const absoluteChromeMaterial = new THREE.MeshStandardMaterial({
      color: 0xf1f3f7,
      roughness: 0.06,
      metalness: 0.98,
    });

    // Dark grey titanium for standard tripod components and pan controls
    const darkTitaniumMetalMaterial = new THREE.MeshStandardMaterial({
      color: 0x2e3035,
      roughness: 0.32,
      metalness: 0.86,
    });

    // Signature Sony Alpha vibrant copper-orange bezel collar paint
    const sonyAlphaOrangeMaterial = new THREE.MeshStandardMaterial({
      color: 0xe65500,
      roughness: 0.16,
      metalness: 0.94,
    });

    // Iconic red G Master badge glass coating
    const redGmasterBadgeMaterial = new THREE.MeshStandardMaterial({
      color: 0xdd1616,
      roughness: 0.12,
      metalness: 0.82,
    });

    // Sapphire coated deep outer lens reflection glass (Cyan & Sapphire Flare)
    const sapphireGlassCoatingMaterial = new THREE.MeshStandardMaterial({
      color: 0x05244f,
      emissive: 0x000000,
      roughness: 0.01,
      metalness: 0.98,
      transparent: true,
      opacity: 0.90,
    });

    // Emerald coated internal refracting glass dome element (Green Catchlights)
    const emeraldGlassCoatingMaterial = new THREE.MeshStandardMaterial({
      color: 0x033b2e,
      emissive: 0x000000,
      roughness: 0.01,
      metalness: 0.96,
      transparent: true,
      opacity: 0.78,
    });

    // Magenta-violet internal refracting glass element (Warm Core Reflections)
    const magentaGlassCoatingMaterial = new THREE.MeshStandardMaterial({
      color: 0x48043a,
      emissive: 0x000000,
      roughness: 0.01,
      metalness: 0.95,
      transparent: true,
      opacity: 0.68,
    });

    // Pristine high-contrast white paint for Sony lettering decals
    const brandingWhiteDecalMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.3,
      metalness: 0.7,
    });


    // =================================================================
    //   A. THE SONY A7R V CAMERA BODY (Photorealistic Detailing)
    // =================================================================
    const cameraBodyGroup = new THREE.Group();
    cameraBodyGroup.position.set(0, 0.44, 0); // Positioned securely on top of quick-release mount
    innerOffsetGroup.add(cameraBodyGroup);

    // 1. Core Chassis (Main camera box shape)
    const bodyBoxGeo = new THREE.BoxGeometry(0.90, 0.58, 0.42);
    const cameraMainChassis = new THREE.Mesh(bodyBoxGeo, sonyMatteBlackMaterial);
    cameraMainChassis.castShadow = true;
    cameraMainChassis.receiveShadow = true;
    cameraBodyGroup.add(cameraMainChassis);

    // 2. Beveled Top Command Deck Plate
    const topPlateGeo = new THREE.BoxGeometry(0.90, 0.08, 0.40);
    const cameraTopDeck = new THREE.Mesh(topPlateGeo, sonyMatteBlackMaterial);
    cameraTopDeck.position.set(0, 0.30, -0.01);
    cameraTopDeck.castShadow = true;
    cameraBodyGroup.add(cameraTopDeck);

    // 3. Ergonomic Right Leatherette Grip Wrap (Sony high-tactile grip curve)
    const gripBaseGeo = new THREE.CylinderGeometry(0.25, 0.22, 0.58, 16, 1, false, -Math.PI / 2, Math.PI);
    const rightSideGrip = new THREE.Mesh(gripBaseGeo, cameraLeatheretteMaterial);
    rightSideGrip.position.set(-0.43, 0.0, 0.12);
    rightSideGrip.scale.set(0.72, 1.0, 1.22);
    rightSideGrip.castShadow = true;
    cameraBodyGroup.add(rightSideGrip);

    // 4. Viewfinder Housing (Top humped EVF module)
    const evfShellGeo = new THREE.BoxGeometry(0.24, 0.15, 0.26);
    const evfHumpModule = new THREE.Mesh(evfShellGeo, sonyMatteBlackMaterial);
    evfHumpModule.position.set(0, 0.37, -0.04);
    evfHumpModule.castShadow = true;
    cameraBodyGroup.add(evfHumpModule);

    // Specialized EVF rubber eyepiece frame
    const eyepieceRubberGeo = new THREE.BoxGeometry(0.18, 0.10, 0.06);
    const eyepieceFrame = new THREE.Mesh(eyepieceRubberGeo, cameraLeatheretteMaterial);
    eyepieceFrame.position.set(0, 0.37, -0.17);
    cameraBodyGroup.add(eyepieceFrame);

    // Embedded optical finder sensor glass inside eyepiece
    const eyepieceGlassGeo = new THREE.BoxGeometry(0.11, 0.05, 0.01);
    const eyepieceGlass = new THREE.Mesh(eyepieceGlassGeo, emeraldGlassCoatingMaterial);
    eyepieceGlass.position.set(0, 0.37, -0.201);
    cameraBodyGroup.add(eyepieceGlass);

    // Viewfinder Hot-Shoe flash bracket plate (Glistening Chrome)
    const hotShoeGeo = new THREE.BoxGeometry(0.12, 0.015, 0.13);
    const hotShoePlate = new THREE.Mesh(hotShoeGeo, absoluteChromeMaterial);
    hotShoePlate.position.set(0, 0.45, -0.04);
    cameraBodyGroup.add(hotShoePlate);

    // 5. Authentic White Embossed "SONY" Brandplate Decal on EVF front slope
    const sonyPlateGeo = new THREE.BoxGeometry(0.14, 0.038, 0.02);
    const sonyDecalPlate = new THREE.Mesh(sonyPlateGeo, brandingWhiteDecalMaterial);
    sonyDecalPlate.position.set(0, 0.41, 0.09);
    cameraBodyGroup.add(sonyDecalPlate);

    // Premium Signature Copper-Orange Alpha System Tag
    const alphaTagGeo = new THREE.BoxGeometry(0.045, 0.045, 0.01);
    const alphaTagMesh = new THREE.Mesh(alphaTagGeo, sonyAlphaOrangeMaterial);
    alphaTagMesh.position.set(0.30, 0.18, 0.215);
    cameraBodyGroup.add(alphaTagMesh);

    // High End "R" Professional Moniker (Sony A7R high-tier photography indicator)
    const monikerTagGeo = new THREE.BoxGeometry(0.04, 0.04, 0.01);
    const monikerTagMesh = new THREE.Mesh(monikerTagGeo, redGmasterBadgeMaterial);
    monikerTagMesh.position.set(0.30, 0.11, 0.215);
    cameraBodyGroup.add(monikerTagMesh);

    // 6. Detailed Command Dials and knurled controls on the deck
    const commandDialGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.035, 18);
    
    // Left Knurled Shooting Mode Select Dial
    const modeSelectDial = new THREE.Mesh(commandDialGeo, sonyMatteBlackMaterial);
    modeSelectDial.position.set(-0.25, 0.35, -0.05);
    modeSelectDial.castShadow = true;
    cameraBodyGroup.add(modeSelectDial);

    // Right Metallic Knurled Exposure Dial with Chrome Highlights
    const exposureSelectDial = new THREE.Mesh(commandDialGeo, absoluteChromeMaterial);
    exposureSelectDial.position.set(0.28, 0.35, -0.08);
    exposureSelectDial.castShadow = true;
    cameraBodyGroup.add(exposureSelectDial);

    // Tilted Shutter click button assembly on front grip extension
    const shutterCollarGeo = new THREE.CylinderGeometry(0.038, 0.042, 0.05, 12);
    const shutterCollar = new THREE.Mesh(shutterCollarGeo, sonyMatteBlackMaterial);
    shutterCollar.position.set(-0.35, 0.33, 0.12);
    shutterCollar.rotation.set(-0.15, 0, 0);
    cameraBodyGroup.add(shutterCollar);

    const shutterButtonGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.025, 12);
    const shutterButtonClicker = new THREE.Mesh(shutterButtonGeo, absoluteChromeMaterial);
    shutterButtonClicker.position.set(-0.35, 0.36, 0.13);
    shutterButtonClicker.rotation.set(-0.15, 0, 0);
    cameraBodyGroup.add(shutterButtonClicker);

    // Custom Red Movie Record Button on core deck
    const recordButtonGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.012, 10);
    const recordButton = new THREE.Mesh(recordButtonGeo, redGmasterBadgeMaterial);
    recordButton.position.set(0.12, 0.35, -0.04);
    cameraBodyGroup.add(recordButton);

    // Electronic LCD Screen Back Panel (Mirror Glass)
    const lcdScreenGeo = new THREE.BoxGeometry(0.74, 0.45, 0.02);
    const lcdMainScreen = new THREE.Mesh(lcdScreenGeo, cameraLeatheretteMaterial); // standard dark frame
    lcdMainScreen.position.set(0, 0.0, -0.215);
    cameraBodyGroup.add(lcdMainScreen);

    const lcdMirrorGeo = new THREE.BoxGeometry(0.68, 0.38, 0.015);
    const lcdGlassOverlay = new THREE.Mesh(lcdMirrorGeo, sapphireGlassCoatingMaterial); // catches gorgeous rear light reflections
    lcdGlassOverlay.position.set(0, 0.0, -0.222);
    cameraBodyGroup.add(lcdGlassOverlay);


    // =================================================================
    //   A2. PROFESSIONAL HOTSHOE SPEEDLIGHT FLASH UNIT (Highly Realistic)
    // =================================================================
    const flashUnitGroup = new THREE.Group();
    flashUnitGroup.position.set(0, 0.45, -0.04); // Sits symmetrically on top of hotshoe bracket plate
    cameraBodyGroup.add(flashUnitGroup);

    // Speedlight attachment base foot
    const flashBaseFootGeo = new THREE.BoxGeometry(0.12, 0.04, 0.10);
    const flashBaseFoot = new THREE.Mesh(flashBaseFootGeo, darkTitaniumMetalMaterial);
    flashUnitGroup.add(flashBaseFoot);

    // Chrome knurled locking ring
    const lockWheelGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.02, 16);
    const lockWheel = new THREE.Mesh(lockWheelGeo, absoluteChromeMaterial);
    lockWheel.position.set(0, 0.02, 0);
    flashUnitGroup.add(lockWheel);

    // Speedlight electronic main column block
    const flashColumnGeo = new THREE.BoxGeometry(0.14, 0.18, 0.11);
    const flashColumn = new THREE.Mesh(flashColumnGeo, sonyMatteBlackMaterial);
    flashColumn.position.set(0, 0.11, 0);
    flashColumn.castShadow = true;
    flashUnitGroup.add(flashColumn);

    // Red infrared receiver autofocal grid assist panel
    const afWindowGeo = new THREE.BoxGeometry(0.08, 0.05, 0.01);
    const afWindow = new THREE.Mesh(afWindowGeo, redGmasterBadgeMaterial);
    afWindow.position.set(0, 0.11, 0.056);
    flashUnitGroup.add(afWindow);

    // Tilt hinge drum
    const tiltHingeGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.11, 12);
    const tiltHinge = new THREE.Mesh(tiltHingeGeo, darkTitaniumMetalMaterial);
    tiltHinge.position.set(0, 0.21, 0);
    tiltHinge.rotation.set(0, 0, Math.PI / 2);
    flashUnitGroup.add(tiltHinge);

    // Large rectangular flash strobe unit head (Tilted slightly forward)
    const flashHeadGeo = new THREE.BoxGeometry(0.18, 0.11, 0.14);
    const flashHead = new THREE.Mesh(flashHeadGeo, sonyMatteBlackMaterial);
    flashHead.position.set(0, 0.26, 0.02);
    flashHead.castShadow = true;
    flashUnitGroup.add(flashHead);

    // Glowing Speedlight lens panel material
    const flashLensMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x000000,
      roughness: 0.12,
      metalness: 0.15,
      transparent: true,
      opacity: 0.94,
    });
    // Diffuse glass shield on speedlight head
    const flashLensGeo = new THREE.BoxGeometry(0.15, 0.08, 0.015);
    const flashLens = new THREE.Mesh(flashLensGeo, flashLensMaterial);
    flashLens.position.set(0, 0.26, 0.091);
    flashUnitGroup.add(flashLens);

    // Strobe flash emitter light sources
    const speedlightGlowLight = new THREE.PointLight(0xffffff, 0, 15);
    speedlightGlowLight.position.set(0, 0.26, 0.12);
    flashUnitGroup.add(speedlightGlowLight);


    // =================================================================
    //   B. THE EXQUISITE SONY FE G MASTER PROFESSIONAL LENS
    // =================================================================
    const lensSystemGroup = new THREE.Group();
    lensSystemGroup.position.set(0, 0.44, 0.21); // Aligned directly on center mount of camera chassis
    innerOffsetGroup.add(lensSystemGroup);

    // 1. Copper-Orange Trademark Flange Mount ring
    const mountBezelGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.02, 24);
    const mountBezelRing = new THREE.Mesh(mountBezelGeo, sonyAlphaOrangeMaterial);
    mountBezelRing.position.set(0, 0, 0.01);
    mountBezelRing.rotation.set(Math.PI / 2, 0, 0);
    lensSystemGroup.add(mountBezelRing);

    // 2. Heavy-Duty Stainless Alloy Lock Ring (Catches key light on right side)
    const mountSteelCollarGeo = new THREE.CylinderGeometry(0.23, 0.23, 0.045, 24);
    const mountSteelCollar = new THREE.Mesh(mountSteelCollarGeo, absoluteChromeMaterial);
    mountSteelCollar.position.set(0, 0, 0.035);
    mountSteelCollar.rotation.set(Math.PI / 2, 0, 0);
    lensSystemGroup.add(mountSteelCollar);

    // 3. Structured G-Master Main Barrel Base (Thick heavy feel)
    const mainBarrelGeo = new THREE.CylinderGeometry(0.21, 0.23, 0.20, 32);
    const mainBarrelBlock = new THREE.Mesh(mainBarrelGeo, sonyMatteBlackMaterial);
    mainBarrelBlock.position.set(0, 0, 0.15);
    mainBarrelBlock.rotation.set(Math.PI / 2, 0, 0);
    mainBarrelBlock.castShadow = true;
    lensSystemGroup.add(mainBarrelBlock);

    // 4. Physical 3D Ribbed Focal Focus Ring (Real mechanical ribs capture grazing white highlights)
    const coreFocusRingGeo = new THREE.CylinderGeometry(0.222, 0.222, 0.18, 32);
    const focusRingBase = new THREE.Mesh(coreFocusRingGeo, cameraLeatheretteMaterial);
    focusRingBase.position.set(0, 0, 0.34);
    focusRingBase.rotation.set(Math.PI / 2, 0, 0);
    lensSystemGroup.add(focusRingBase);

    // Generate physical spacer ribs rings - every individual ridge catches bright specular spotlights!
    const ribRingGeo = new THREE.CylinderGeometry(0.228, 0.228, 0.010, 32);
    for (let r = 0; r < 8; r++) {
      const ribRing = new THREE.Mesh(ribRingGeo, cameraLeatheretteMaterial);
      ribRing.position.set(0, 0, 0.26 + r * 0.022);
      ribRing.rotation.set(Math.PI / 2, 0, 0);
      lensSystemGroup.add(ribRing);
    }

    // 5. Solid Middle Section holding the range scale
    const midSectionGeo = new THREE.CylinderGeometry(0.215, 0.215, 0.06, 32);
    const midSectionBlock = new THREE.Mesh(midSectionGeo, sonyMatteBlackMaterial);
    midSectionBlock.position.set(0, 0, 0.46);
    midSectionBlock.rotation.set(Math.PI / 2, 0, 0);
    lensSystemGroup.add(midSectionBlock);

    // G Master signature red square badge
    const gMasterBadgeGeo = new THREE.BoxGeometry(0.045, 0.045, 0.015);
    const gMasterBadge = new THREE.Mesh(gMasterBadgeGeo, redGmasterBadgeMaterial);
    gMasterBadge.position.set(-0.215, 0, 0.46);
    gMasterBadge.rotation.set(0, -Math.PI / 2, 0);
    lensSystemGroup.add(gMasterBadge);

    // White text marker inside red badge (G letter symbol)
    const gTextMarkerGeo = new THREE.BoxGeometry(0.02, 0.02, 0.02);
    const gTextMarker = new THREE.Mesh(gTextMarkerGeo, brandingWhiteDecalMaterial);
    gTextMarker.position.set(-0.225, 0, 0.46);
    lensSystemGroup.add(gTextMarker);

    // 6. Physical 3D Ribbed Zoom Control Ring
    const coreZoomRingGeo = new THREE.CylinderGeometry(0.23, 0.23, 0.22, 32);
    const zoomRingBase = new THREE.Mesh(coreZoomRingGeo, cameraLeatheretteMaterial);
    zoomRingBase.position.set(0, 0, 0.60);
    zoomRingBase.rotation.set(Math.PI / 2, 0, 0);
    lensSystemGroup.add(zoomRingBase);

    // Zoom spacer ribs rings
    const zoomRibGeo = new THREE.CylinderGeometry(0.236, 0.236, 0.010, 32);
    for (let z = 0; z < 10; z++) {
      const zoomRib = new THREE.Mesh(zoomRibGeo, cameraLeatheretteMaterial);
      zoomRib.position.set(0, 0, 0.50 + z * 0.022);
      zoomRib.rotation.set(Math.PI / 2, 0, 0);
      lensSystemGroup.add(zoomRib);
    }

    // 7. Polished Silver focal range ribbon (luxury product details)
    const focalScaleRibbonGeo = new THREE.CylinderGeometry(0.228, 0.228, 0.03, 32);
    const focalScaleRibbon = new THREE.Mesh(focalScaleRibbonGeo, absoluteChromeMaterial);
    focalScaleRibbon.position.set(0, 0, 0.72);
    focalScaleRibbon.rotation.set(Math.PI / 2, 0, 0);
    lensSystemGroup.add(focalScaleRibbon);

    // 8. Front Outer Thread Plate
    const frontThreadGeo = new THREE.CylinderGeometry(0.24, 0.25, 0.12, 32);
    const frontThreadBlock = new THREE.Mesh(frontThreadGeo, sonyMatteBlackMaterial);
    frontThreadBlock.position.set(0, 0, 0.80);
    frontThreadBlock.rotation.set(Math.PI / 2, 0, 0);
    lensSystemGroup.add(frontThreadBlock);

    // 9. HIGH-END PRO PHOTOGRAPHER HOLLOW PETAL LENS HOOD
    const hoodBaseRingGeo = new THREE.CylinderGeometry(0.25, 0.26, 0.06, 32);
    const hoodBaseRing = new THREE.Mesh(hoodBaseRingGeo, sonyMatteBlackMaterial);
    hoodBaseRing.position.set(0, 0, 0.88);
    hoodBaseRing.rotation.set(Math.PI / 2, 0, 0);
    lensSystemGroup.add(hoodBaseRing);

    const petalDepth = 0.16;
    const petalThickness = 0.015;

    // Top Petal (Swept outwards)
    const topPetalGeo = new THREE.BoxGeometry(0.22, petalThickness, petalDepth);
    const topPetal = new THREE.Mesh(topPetalGeo, sonyMatteBlackMaterial);
    topPetal.position.set(0, 0.23, 0.96);
    topPetal.rotation.set(-0.12, 0, 0);
    lensSystemGroup.add(topPetal);

    // Bottom Petal (Swept outwards)
    const bottomPetalGeo = new THREE.BoxGeometry(0.22, petalThickness, petalDepth);
    const bottomPetal = new THREE.Mesh(bottomPetalGeo, sonyMatteBlackMaterial);
    bottomPetal.position.set(0, -0.23, 0.96);
    bottomPetal.rotation.set(0.12, 0, 0);
    lensSystemGroup.add(bottomPetal);

    // Left Flare Guard Petal (Tall curve)
    const leftPetalGeo = new THREE.BoxGeometry(petalThickness, 0.18, petalDepth + 0.06);
    const leftPetal = new THREE.Mesh(leftPetalGeo, sonyMatteBlackMaterial);
    leftPetal.position.set(-0.24, 0, 0.99);
    leftPetal.rotation.set(0, -0.12, 0);
    lensSystemGroup.add(leftPetal);

    // Right Flare Guard Petal (Tall curve)
    const rightPetalGeo = new THREE.BoxGeometry(petalThickness, 0.18, petalDepth + 0.06);
    const rightPetal = new THREE.Mesh(rightPetalGeo, sonyMatteBlackMaterial);
    rightPetal.position.set(0.24, 0, 0.99);
    rightPetal.rotation.set(0, 0.12, 0);
    lensSystemGroup.add(rightPetal);

    // 10. MULTI-COATED LENS GLASS PARALLAX ARC
    // Protective Front Glass Plane catching stunning right-side studio highlights
    const lensFrontGlassGeo = new THREE.CylinderGeometry(0.21, 0.21, 0.015, 24);
    const primaryGlassElement = new THREE.Mesh(lensFrontGlassGeo, sapphireGlassCoatingMaterial);
    primaryGlassElement.position.set(0, 0, 0.85);
    primaryGlassElement.rotation.set(Math.PI / 2, 0, 0);
    lensSystemGroup.add(primaryGlassElement);

    // Inner curved refracting emerald glass dome (First depth tier)
    const innerGlassDome1Geo = new THREE.SphereGeometry(0.18, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    const internalGlassDome1 = new THREE.Mesh(innerGlassDome1Geo, emeraldGlassCoatingMaterial);
    internalGlassDome1.position.set(0, 0, 0.82);
    internalGlassDome1.rotation.set(-Math.PI / 2, 0, 0);
    lensSystemGroup.add(internalGlassDome1);
    glassRefractor1Ref.current = internalGlassDome1;

    // Deep curved refracting magenta glass dome (Second internal flare element)
    const innerGlassDome2Geo = new THREE.SphereGeometry(0.14, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    const internalGlassDome2 = new THREE.Mesh(innerGlassDome2Geo, magentaGlassCoatingMaterial);
    internalGlassDome2.position.set(0, 0, 0.73);
    internalGlassDome2.rotation.set(Math.PI / 2, 0, 0);
    lensSystemGroup.add(internalGlassDome2);
    glassRefractor2Ref.current = internalGlassDome2;

    // 11. HIGH POWER SHUTTER FLASH LIGHT (Originates dynamically inside core lens)
    const lensFlashLight = new THREE.PointLight(0xffffff, 0, 16);
    lensFlashLight.position.set(0, 0, 0.88); // Projecting straight from front elements
    lensSystemGroup.add(lensFlashLight);


    // =================================================================
    //   C. UNIVERSAL MOUNTING PLATE & TRIPOD HEAD (Realistic Connector)
    // =================================================================
    const tripodHeadGroup = new THREE.Group();
    tripodHeadGroup.position.set(0, 0.10, 0); // Positioned closely under the camera box plate
    innerOffsetGroup.add(tripodHeadGroup);

    // 1. Arca-Swiss Quick Release Plate (Bolted securely to the camera chassis)
    const quickReleasePlateGeo = new THREE.BoxGeometry(0.38, 0.04, 0.30);
    const quickReleasePlate = new THREE.Mesh(quickReleasePlateGeo, darkTitaniumMetalMaterial);
    quickReleasePlate.position.set(0, 0.02, 0);
    quickReleasePlate.castShadow = true;
    tripodHeadGroup.add(quickReleasePlate);

    // Connection screw thread bolt
    const mountBoltGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.04, 10);
    const mountBolt = new THREE.Mesh(mountBoltGeo, absoluteChromeMaterial);
    mountBolt.position.set(0, 0.05, 0);
    tripodHeadGroup.add(mountBolt);

    // 2. Heavy Receiver Platform Clamp Base (Sturdy housing with locking knobs)
    const platformClampGeo = new THREE.BoxGeometry(0.44, 0.06, 0.34);
    const platformClamp = new THREE.Mesh(platformClampGeo, darkTitaniumMetalMaterial);
    platformClamp.position.set(0, -0.03, 0);
    platformClamp.castShadow = true;
    platformClamp.receiveShadow = true;
    tripodHeadGroup.add(platformClamp);

    // Quick Release adjustment lock thread extending to the right side
    const clampThreadGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.12, 12);
    const clampThreadShaft = new THREE.Mesh(clampThreadGeo, absoluteChromeMaterial);
    clampThreadShaft.position.set(0.24, -0.03, 0);
    clampThreadShaft.rotation.set(0, 0, Math.PI / 2);
    tripodHeadGroup.add(clampThreadShaft);

    // Knurled Locking Knob Handle (Vibrant bronze-gold for mechanical separation)
    const clampKnobGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.045, 12);
    const clampKnob = new THREE.Mesh(clampKnobGeo, sonyAlphaOrangeMaterial); // signature color sync
    clampKnob.position.set(0.28, -0.03, 0);
    clampKnob.rotation.set(0, 0, Math.PI / 2);
    clampKnob.castShadow = true;
    tripodHeadGroup.add(clampKnob);

    // 3. Fluid Spherical Joint Base (Highly Reflective Polished Chrome Ball)
    const metalChromeBallGeo = new THREE.SphereGeometry(0.18, 24, 24);
    const pivotSphereBall = new THREE.Mesh(metalChromeBallGeo, absoluteChromeMaterial);
    pivotSphereBall.position.set(0, -0.16, 0);
    pivotSphereBall.castShadow = true;
    tripodHeadGroup.add(pivotSphereBall);

    // Ball head casing sleeve (dark support socket)
    const ballSocketGeo = new THREE.CylinderGeometry(0.21, 0.21, 0.16, 20);
    const ballSocketCup = new THREE.Mesh(ballSocketGeo, darkTitaniumMetalMaterial);
    ballSocketCup.position.set(0, -0.22, 0);
    ballSocketCup.castShadow = true;
    tripodHeadGroup.add(ballSocketCup);

    // Giant Locking T-Bar Lever for spherical ball friction setting
    const tBarShaftGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.08, 10);
    const tBarShaft = new THREE.Mesh(tBarShaftGeo, absoluteChromeMaterial);
    tBarShaft.position.set(-0.21, -0.20, 0.05);
    tBarShaft.rotation.set(0.3, 0, -Math.PI / 2);
    tripodHeadGroup.add(tBarShaft);

    const tBarHandleGeo = new THREE.BoxGeometry(0.03, 0.14, 0.03);
    const tBarHandle = new THREE.Mesh(tBarHandleGeo, sonyMatteBlackMaterial);
    tBarHandle.position.set(-0.25, -0.20, 0.05);
    tBarHandle.rotation.set(0.3, 0, -Math.PI / 2);
    tripodHeadGroup.add(tBarHandle);

    // 4. Fluid Drag Pan Bar Handle (Extending backward for camera pacing controls)
    const dragBarGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.50, 10);
    const steelDragBar = new THREE.Mesh(dragBarGeo, absoluteChromeMaterial);
    steelDragBar.position.set(-0.16, -0.24, -0.24);
    steelDragBar.rotation.set(0.35, 0.16, -Math.PI / 4);
    steelDragBar.castShadow = true;
    tripodHeadGroup.add(steelDragBar);

    // Ribbed rubber handle grip on pan bar end
    const panBarGripGeo = new THREE.CylinderGeometry(0.019, 0.019, 0.16, 12);
    const rubberPanGrip = new THREE.Mesh(panBarGripGeo, cameraLeatheretteMaterial);
    rubberPanGrip.position.set(-0.33, -0.38, -0.35);
    rubberPanGrip.rotation.set(0.35, 0.16, -Math.PI / 4);
    tripodHeadGroup.add(rubberPanGrip);

    // 5. Laser-Etched Panoramic Scale Base Ring
    const panRingGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.06, 24);
    const panningBaseRing = new THREE.Mesh(panRingGeo, darkTitaniumMetalMaterial);
    panningBaseRing.position.set(0, -0.31, 0);
    tripodHeadGroup.add(panningBaseRing);

    // Panoramic ticks lines around base ring scale (Glistening Chrome Bars)
    const tickLineGeo = new THREE.BoxGeometry(0.008, 0.04, 0.245);
    for (let t = 0; t < 12; t++) {
      const scaleTick = new THREE.Mesh(tickLineGeo, absoluteChromeMaterial);
      scaleTick.position.set(0, -0.31, 0);
      scaleTick.rotation.set(0, (t * Math.PI) / 6, 0);
      tripodHeadGroup.add(scaleTick);
    }

    // Tripod Base Collar Platform
    const tripodCollarGeo = new THREE.CylinderGeometry(0.24, 0.26, 0.12, 18);
    const tripodCollarBase = new THREE.Mesh(tripodCollarGeo, darkTitaniumMetalMaterial);
    tripodCollarBase.position.set(0, -0.39, 0);
    tripodCollarBase.castShadow = true;
    tripodHeadGroup.add(tripodCollarBase);


    // =================================================================
    //   D. THE TELESCOPIC TRIPOD STAND LEGS (Grounded support)
    // =================================================================
    const tripodLegsGroup = new THREE.Group();
    tripodLegsGroup.position.set(0, -0.36, 0);
    innerOffsetGroup.add(tripodLegsGroup);

    const primaryLegLength = 1.62;
    const legMainCylinderGeo = new THREE.CylinderGeometry(0.034, 0.026, primaryLegLength, 12);
    const lowerLegCylinderGeo = new THREE.CylinderGeometry(0.018, 0.014, 0.90, 12);
    
    // Leg 1: Front Left Spread
    const upperLeg1 = new THREE.Mesh(legMainCylinderGeo, darkTitaniumMetalMaterial);
    upperLeg1.position.set(-0.25, -primaryLegLength / 2 - 0.08, 0.23);
    upperLeg1.rotation.set(0.20, 0, 0.20);
    upperLeg1.castShadow = true;
    tripodLegsGroup.add(upperLeg1);

    // Leg 1 Lower Chrome Extension
    const lowerLeg1 = new THREE.Mesh(lowerLegCylinderGeo, absoluteChromeMaterial);
    lowerLeg1.position.set(-0.46, -primaryLegLength - 0.20, 0.44);
    lowerLeg1.rotation.set(0.20, 0, 0.20);
    lowerLeg1.castShadow = true;
    tripodLegsGroup.add(lowerLeg1);

    // Segment Joint Lock Box 1
    const lockBoxGeo = new THREE.BoxGeometry(0.07, 0.09, 0.07);
    const lockBox1 = new THREE.Mesh(lockBoxGeo, sonyMatteBlackMaterial);
    lockBox1.position.set(-0.35, -primaryLegLength / 2 - 0.70, 0.33);
    lockBox1.rotation.set(0.20, 0, 0.20);
    tripodLegsGroup.add(lockBox1);

    // Leg 2: Front Right Spread
    const upperLeg2 = new THREE.Mesh(legMainCylinderGeo, darkTitaniumMetalMaterial);
    upperLeg2.position.set(0.25, -primaryLegLength / 2 - 0.08, 0.23);
    upperLeg2.rotation.set(0.20, 0, -0.20);
    upperLeg2.castShadow = true;
    tripodLegsGroup.add(upperLeg2);

    // Leg 2 Lower Chrome Extension
    const lowerLeg2 = new THREE.Mesh(lowerLegCylinderGeo, absoluteChromeMaterial);
    lowerLeg2.position.set(0.46, -primaryLegLength - 0.20, 0.44);
    lowerLeg2.rotation.set(0.20, 0, -0.20);
    lowerLeg2.castShadow = true;
    tripodLegsGroup.add(lowerLeg2);

    // Segment Joint Lock Box 2
    const lockBox2 = new THREE.Mesh(lockBoxGeo, sonyMatteBlackMaterial);
    lockBox2.position.set(0.35, -primaryLegLength / 2 - 0.70, 0.33);
    lockBox2.rotation.set(0.20, 0, -0.20);
    tripodLegsGroup.add(lockBox2);

    // Leg 3: Back Stabilizer Leg extending deep
    const upperLeg3 = new THREE.Mesh(legMainCylinderGeo, darkTitaniumMetalMaterial);
    upperLeg3.position.set(0, -primaryLegLength / 2 - 0.08, -0.32);
    upperLeg3.rotation.set(-0.28, 0, 0);
    upperLeg3.castShadow = true;
    tripodLegsGroup.add(upperLeg3);

    // Leg 3 Lower Chrome Extension
    const lowerLeg3 = new THREE.Mesh(lowerLegCylinderGeo, absoluteChromeMaterial);
    lowerLeg3.position.set(0, -primaryLegLength - 0.22, -0.63);
    lowerLeg3.rotation.set(-0.28, 0, 0);
    lowerLeg3.castShadow = true;
    tripodLegsGroup.add(lowerLeg3);

    // Segment Joint Lock Box 3
    const lockBox3 = new THREE.Mesh(lockBoxGeo, sonyMatteBlackMaterial);
    lockBox3.position.set(0, -primaryLegLength / 2 - 0.70, -0.47);
    lockBox3.rotation.set(-0.28, 0, 0);
    tripodLegsGroup.add(lockBox3);


    // =================================================================
    //   E. MATTE STUDIO BACKGROUND SHADOW CATCHER
    // =================================================================
    const groundPlaneGeo = new THREE.PlaneGeometry(10, 10);
    const shadowMaterial = new THREE.ShadowMaterial({ opacity: 0.65 });
    const groundShadowCatcher = new THREE.Mesh(groundPlaneGeo, shadowMaterial);
    groundShadowCatcher.rotation.x = -Math.PI / 2;
    groundShadowCatcher.position.y = -2.12; 
    groundShadowCatcher.receiveShadow = true;
    scene.add(groundShadowCatcher);


    // =================================================================
    //   F. ATMOSPHERIC DUST REVERBERATION PARTICLES
    // =================================================================
    const floatingScatterCount = 55;
    const scatterGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(floatingScatterCount * 3);

    for (let i = 0; i < floatingScatterCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 6; // X
      particlePositions[i + 1] = (Math.random() - 0.5) * 5; // Y
      particlePositions[i + 2] = (Math.random() - 0.5) * 4; // Z
    }

    scatterGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    
    const scatterMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.038,
      transparent: true,
      opacity: 0.40,
      blending: THREE.AdditiveBlending,
    });

    const atmosphericParticles = new THREE.Points(scatterGeo, scatterMaterial);
    scene.add(atmosphericParticles);
    particleGroupRef.current = atmosphericParticles;


    // =================================================================
    //   G. HIGH INTENSITY LUXURY LIGHTING SYSTEM (RIGHT-SIDE FOCUS)
    // =================================================================
    
    // 1. Core soft physical fill
    const fillAmbient = new THREE.AmbientLight(0xffffff, 2.2);
    scene.add(fillAmbient);

    // 2. PRIMARY STRONG SOFT WHITE KEY LIGHT (Located exclusively on the RIGHT SIDE)
    const keySpotlightRight = new THREE.DirectionalLight(0xffffff, 5.0);
    keySpotlightRight.position.set(6.5, 2.0, 3.5); 
    keySpotlightRight.castShadow = true;
    keySpotlightRight.shadow.mapSize.width = 2048; 
    keySpotlightRight.shadow.mapSize.height = 2048;
    keySpotlightRight.shadow.bias = -0.0001;
    scene.add(keySpotlightRight);

    // 3. EXTRA CRISP SIDE SPOTLIGHT
    const highlightsSpotRight = new THREE.SpotLight(0xffffff, 4.0);
    highlightsSpotRight.position.set(5.5, 3.0, 2.0);
    highlightsSpotRight.angle = Math.PI / 4;
    highlightsSpotRight.penumbra = 0.4;
    scene.add(highlightsSpotRight);

    // 4. POWERFUL WHITE RIM LIGHT
    const rimLightLeftBack = new THREE.DirectionalLight(0xffffff, 4.2);
    rimLightLeftBack.position.set(-6, 3.0, -4);
    scene.add(rimLightLeftBack);

    // 5. DIRECT COLD BACK SILHOUETTE RIM LIGHT
    const rimLightDirectBack = new THREE.DirectionalLight(0xffffff, 3.8);
    rimLightDirectBack.position.set(0, 4.0, -6);
    scene.add(rimLightDirectBack);

    // 6. Deep cool blue shadows softening fill
    const shadowsCoolFillLeft = new THREE.DirectionalLight(0x19253d, 1.8);
    shadowsCoolFillLeft.position.set(-7, -1, 3.0);
    scene.add(shadowsCoolFillLeft);


    // -----------------------------------------------------------------
    //   H. HIGH-FIDELITY DRAW LOOP ENGINE WITH INERTIAL HOVER LERP & FLASH
    // -----------------------------------------------------------------
    let reqId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      reqId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // INTERACTIVE ROTATION MECHANICS:
      // - Completely stationary, still by default (No auto rotation loop, no floating wave loops)
      // - Standard resting offset: Elegant 3/4 commercial beauty angle:
      //   Yaw Y is -0.42, Pitch X is 0.05
      const baseRestingY = -0.42;
      const baseRestingX = 0.05;

      const targetRotY = isHoveringRef.current ? (baseRestingY + mouseRef.current.x * 1.0) : baseRestingY;
      const targetRotX = isHoveringRef.current ? (baseRestingX + mouseRef.current.y * 0.5) : baseRestingX;

      if (actionGroup) {
        actionGroup.rotation.y = THREE.MathUtils.lerp(actionGroup.rotation.y, targetRotY, 0.06);
        actionGroup.rotation.x = THREE.MathUtils.lerp(actionGroup.rotation.x, targetRotX, 0.06);
      }

      // Slightly slide optical elements internally
      if (glassRefractor1Ref.current && glassRefractor2Ref.current) {
        glassRefractor1Ref.current.position.z = 0.82 + Math.sin(elapsedTime * 1.2) * 0.005;
        glassRefractor2Ref.current.position.z = 0.73 + Math.cos(elapsedTime * 0.9) * 0.007;
      }

      // Gently swirl background dust particles
      if (particleGroupRef.current) {
        particleGroupRef.current.rotation.y = elapsedTime * 0.012;
        particleGroupRef.current.rotation.x = elapsedTime * 0.006;
      }

      // -----------------------------------------------------------------
      //   I. REALISTIC SHUTTER & SPEEDLIGHT FLASH CONTROLLER (4.5s CYCLE)
      // -----------------------------------------------------------------
      const cycleDuration = 4.5;
      const cycleTime = elapsedTime % cycleDuration;
      let flashVal = 0.0;

      // 0.4-second cinematic shutter duration envelope
      if (cycleTime < 0.40) {
        if (cycleTime < 0.06) {
          // Sharp flash impact: 0 to 1.0 in 60ms
          flashVal = cycleTime / 0.06;
        } else {
          // Soft physical fade back
          const decayT = (cycleTime - 0.06) / 0.34;
          flashVal = Math.exp(-decayT * 5.8);
        }
      }

      // Synchronize overall scene exposure to mimic photo highlight burst
      renderer.toneMappingExposure = 1.72 + flashVal * 2.3;

      // Drive flash emitters intensity (Lens and Speedlight unit shine beautifully!)
      lensFlashLight.intensity = flashVal * 42.0;
      speedlightGlowLight.intensity = flashVal * 48.0;

      // Make internal glass elements and physical flash lens glow dynamically
      sapphireGlassCoatingMaterial.emissive.setRGB(0.0, flashVal * 0.35, flashVal * 0.85);
      emeraldGlassCoatingMaterial.emissive.setRGB(0.0, flashVal * 0.65, flashVal * 0.30);
      magentaGlassCoatingMaterial.emissive.setRGB(flashVal * 0.75, 0.0, flashVal * 0.45);
      flashLensMaterial.emissive.setRGB(flashVal, flashVal, flashVal);

      // Increase particle highlights during active burst
      if (particleGroupRef.current) {
        scatterMaterial.size = 0.038 + flashVal * 0.035;
      }

      // Direct-DOM instant update for the HTML screen flash layer
      if (flashOverlayRef.current) {
        flashOverlayRef.current.style.opacity = (flashVal * 0.38).toString();
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener("resize", handleResize);
      if (container && renderer.domElement) {
        try {
          container.removeChild(renderer.domElement);
         } catch (_) {}
      }
      renderer.dispose();
    };

  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.8, ease: "easeOut" }}
      className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[640px] flex items-center justify-center overflow-hidden py-4 sm:py-8 lg:py-0 cursor-pointer pl-0 lg:pl-16 xl:pl-24"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      {/* High-fidelity flash burst HTML overlay covering the hero component */}
      <div 
        ref={flashOverlayRef}
        className="absolute inset-0 bg-white pointer-events-none z-20 transition-all duration-75"
        style={{ opacity: 0, mixBlendMode: "screen" }}
      />

      {/* Elegant dark radial vignette */}
      <div 
        className="absolute inset-0 bg-radial from-transparent via-transparent to-[#111111] pointer-events-none z-10"
      />

      {/* Mounting ThreeJS WebGL Canvas */}
      <div 
        ref={mountRef} 
        className="w-full h-full relative z-0"
      />
    </motion.div>
  );
}
