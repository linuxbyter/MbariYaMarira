"use client"

import { useState, useRef, useEffect } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { Group, Mesh, SphereGeometry, MeshStandardMaterial, Color, Vector3 } from "three"

interface FamilyMember {
  id: string
  name: string
  relation: string
  color: string
}

const colors = [
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#96CEB4",
  "#FFE65A",
  "#FF847C",
  "#A855F7",
  "#F97316",
]

export default function FamilyTree3D() {
  const [members, setMembers] = useState<FamilyMember[]>([])
  const treeRef = useRef<Group>(null)

  // Initialize with some family members
  useEffect(() => {
    const initialMembers: FamilyMember[] = [
      { id: "1", name: "Mom", relation: "Mother", color: "#FF6B6B" },
      { id: "2", name: "Dad", relation: "Father", color: "#4ECDC4" },
      { id: "3", name: "Sarah", relation: "Sister", color: "#45B7D1" },
      { id: "4", name: "Tom", relation: "Brother", color: "#96CEB4" },
      { id: "5", name: "Mike", relation: "Uncle", color: "#FFE65A" },
      { id: "6", name: "Lisa", relation: "Aunt", color: "#FF847C" },
    ]
    setMembers(initialMembers)
  }, [])

  // Add a new member when clicked on a fruit
  const handleAddMember = (name: string, relation: string) => {
    const newColor = colors[Math.floor(Math.random() * colors.length)]
    const newMember: FamilyMember = {
      id: Date.now().toString(),
      name,
      relation,
      color: newColor,
    }
    setMembers((prev) => [...prev, newMember])
  }

  return (
    <Canvas
      camera={{ position: [0, 10, 20], fov: 75 }}
      controls={OrbitControls}
      style={{ width: "100%", height: "100vh" }}
      shadows
    >
      <ambientLight intensity={0.5} />
      <directionLight position={[10, 15, 10]} intensity={1} castShadow />

      {/* The Orchard Background */}
      <group position={[-5, 0, -5]}>
        {/* Ground */}
        <mesh receiveShadow>
          <planeGeometry args={[100, 100]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>

        {/* Trees in the orchard */}
        <group rotation={[-0.2, 0, 0]}>
          {/* Main Family Tree */}
          <FamilyTree
            ref={treeRef}
            memberColors={members.map((m) => m.color)}
            onFruitClick={(name, relation) => handleAddMember(name, relation)}
          />

          {/* Additional orchard trees */}
          <group position={[-8, 0, 8]} rotation={[-0.1, 0.3, 0]}>
            <TreeTrunk height={8} radius={1.5} color="#8B5A2B" />
            <TreeCanopy height={6} radius={2.5} color="#22C55E" />
          </group>

          <group position={[8, 0, 8]} rotation={[0.1, -0.3, 0]}>
            <TreeTrunk height={7} radius={1.8} color="#8B5A2B" />
            <TreeCanopy height={5} radius={2.2} color="#16A34A" />
          </group>

          <group position={[-8, 0, -8]} rotation={[0.2, -0.2, 0.1]}>
            <TreeTrunk height={9} radius={2} color="#8B5A2B" />
            <TreeCanopy height={7} radius={3} color="#15803D" />
          </group>

          <group position={[8, 0, -8]} rotation={[-0.1, 0.1, -0.2]}>
            <TreeTrunk height={6} radius={1.6} color="#8B5A2B" />
            <TreeCanopy height={5} radius={2} color="#15803D" />
          </group>
        </group>
      </group>

      {/* Information panel */}
      <group position={[15, 0, -5]}>
        <div style={{
          background: "rgba(255, 255, 255, 0.9)",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          maxWidth: "300px",
          height: "fit-content",
        }}>
          <h2 style={{ color: "#333", marginBottom: "15px" }}>Family Tree</h2>
          {members.length === 0 && (
            <p style={{ color: "#666", fontStyle: "italic" }}>Click on fruits to add family members</p>
          )}
          <ul style={{ listStyle: "none", padding: 0 }}>
            {members.map((member) => (
              <li
                key={member.id}
                style={{
                  background: `linear-gradient(135, ${member.color}, darker(${member.color}))`,
                  padding: "10px 15px",
                  margin: "8px 0",
                  borderRadius: "20px",
                  color: "white",
                  fontWeight: "500",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "transform 0.2s",
                }}
              >
                <span>{member.name} ({member.relation})</span>
                <button
                  onClick={() => {}}
                  style={{
                    background: "none",
                    border: "none",
                    color: "rgba(255,255,255,0.8)",
                    fontSize: "0.8em",
                    cursor: "pointer",
                  }}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
          {members.length > 0 && (
            <p style={{ marginTop: "15px", fontSize: "0.9em", color: "#666" }}>
              {members.length} family members
            </p>
          )}
        </div>
      </group>
    </Canvas>
  )
}

// Helper component for the tree trunk
function TreeTrunk({ height, radius, color }: { height: number; radius: number; color: string }) {
  return (
    <mesh receiveShadow castShadow>
      <cylinderGeometry
        radiusTop={0.5}
        radiusBottom={radius}
        height={height}
        radialSegments={12}
      />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}

// Helper component for the tree canopy
function TreeCanopy({ height, radius, color }: { height: number; radius: number; color: string }) {
  return (
    <mesh receiveShadow castShadow>
      <SphereGeometry args={[radius, 32, 32]} />
      <meshStandardMaterial color={color} transparent opacity={0.9} />
    </mesh>
  )
}

// Main family tree structure with fruits
function FamilyTree({
  ref,
  memberColors,
  onFruitClick,
}: {
  ref: React.RefObject<Group>
  memberColors: string[]
  onFruitClick: (name: string, relation: string) => void
}) {
  return (
    <group ref={ref} rotate={[-0.5, 0, 0]}>
      {/* Trunk */}
      <mesh receiveShadow castShadow>
        <cylinderGeometry radiusTop={0.5} radiusBottom={1.5} height={6} radialSegments={12} />
        <meshStandardMaterial color="#6B4A2E" />
      </mesh>

      {/* Fruits (representing family members) */}
      {memberColors.map((color, index) => {
        const angle = (index / memberColors.length) * (Math.PI * 2) - Math.PI / 2
        const height = 3 + Math.sin(index * 0.5) * 1.5
        const x = Math.cos(angle) * 2.5
        const z = Math.sin(angle) * 2.5

        return (
          <group key={index} position={[x, height, z]} onClick={() => onFruitClick(`New ${index}`, "Relative")}>
            <group position={[x, height, z]}>
              <sphere args={[0.5, 12, 12]} />
              <meshStandardMaterial color={color} />
            </group>
          </group>
        )
      })}
    </group>
  )
}