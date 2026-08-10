"use client";

import { useState, useEffect } from "react";
import { PartyPopper, Trophy, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SlotMachineProps {
  names: string[];
  winner: string;
  prizeName: string;
  winnerDetails?: string;
  onComplete: () => void;
  onClose: () => void;
}

export function SlotMachine({ names, winner, prizeName, winnerDetails, onComplete, onClose }: SlotMachineProps) {
  const [currentName, setCurrentName] = useState(names[0] || "Mengacak...");
  const [isFinished, setIsFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    let timeout1: NodeJS.Timeout;
    let timeout2: NodeJS.Timeout;
    let timeout3: NodeJS.Timeout;
    let speed = 50;

    const startCycling = (currentSpeed: number) => {
      interval = setInterval(() => {
        const randomName = names[Math.floor(Math.random() * names.length)];
        setCurrentName(randomName);
      }, currentSpeed);
    };

    // Phase 1: Fast
    startCycling(speed);

    // Phase 2: Slower after 2s
    timeout1 = setTimeout(() => {
      clearInterval(interval);
      startCycling(150);
    }, 2000);

    // Phase 3: Much slower after 3s
    timeout2 = setTimeout(() => {
      clearInterval(interval);
      startCycling(300);
    }, 3000);

    // Phase 4: Stop at winner after 4.5s
    timeout3 = setTimeout(() => {
      clearInterval(interval);
      setCurrentName(winner);
      setIsFinished(true);
      setShowConfetti(true);
      onComplete();
    }, 4500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout1);
      clearTimeout(timeout2);
      clearTimeout(timeout3);
    };
  }, [names, winner, onComplete]);

  return (
    <div className="relative bg-white rounded-2xl p-8 text-center overflow-hidden shadow-2xl border-4 border-red-500 max-w-lg mx-auto w-full">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-50 to-white -z-10" />
      
      <div className="absolute top-4 right-4 z-10">
        <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full h-8 w-8 text-gray-400 hover:text-gray-700">
           <X className="w-5 h-5" />
        </Button>
      </div>

      <div className="mb-6">
        <div className="inline-flex items-center justify-center p-3 bg-red-100 text-red-600 rounded-full mb-4">
          <Trophy className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-gray-600 uppercase tracking-widest">Undian Doorprize</h2>
        <p className="text-2xl font-extrabold text-red-600 mt-2">{prizeName}</p>
      </div>

      <div className="my-8 relative">
        <div className="absolute inset-0 bg-red-600 opacity-5 blur-xl rounded-full" />
        <div className={`transition-all duration-300 transform ${isFinished ? 'scale-110' : 'scale-100'}`}>
          <div className={`text-4xl md:text-5xl font-black py-8 px-4 rounded-xl border-y-4 ${isFinished ? 'text-red-600 border-red-500 bg-red-50' : 'text-gray-800 border-gray-200 bg-gray-50'}`}>
            {currentName}
          </div>
        </div>
      </div>

      <div className={`transition-all duration-700 ease-out transform ${isFinished ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        {isFinished && (
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2 text-xl font-semibold text-green-600">
              <PartyPopper className="w-6 h-6 animate-bounce" />
              <span>Selamat kepada pemenang!</span>
              <PartyPopper className="w-6 h-6 animate-bounce" />
            </div>
            {winnerDetails && (
              <p className="text-gray-600 font-medium bg-gray-100 inline-block px-4 py-2 rounded-full">
                {winnerDetails}
              </p>
            )}
          </div>
        )}
      </div>
      
      {isFinished && (
        <div className="mt-8">
           <Button onClick={onClose} className="bg-red-600 hover:bg-red-700 w-full text-lg h-12">
             Tutup
           </Button>
        </div>
      )}
    </div>
  );
}
