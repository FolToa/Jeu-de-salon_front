import { useEffect, useRef, useState } from "react";
import { FaPause, FaPlay } from "react-icons/fa";
import "../styles/AudioPlayer.css";

type Props = {
    audioUrl: string
    start: number
}


export default function AudioPlayer(props: Props) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(props.start | 0);
    const [duration, setDuration] = useState(0);

    const audioRef = useRef<HTMLAudioElement | null>(null);

    const togglePlay = async () => {
        if(!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            try {
                await audioRef.current.play();
                setIsPlaying(true);
            } catch (error) {
                console.error("Lecture impossible :", error);
            }
        }
    }

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!audioRef.current) return;
        audioRef.current.currentTime = Number(e.target.value);
    };

    const getTime = (time: number) =>
        Math.floor(time / 60) + ":" + ("0" + Math.floor(time % 60)).slice(-2);

    useEffect(() => {
        if(audioRef.current){
            audioRef.current.currentTime = 15//props.start | 0
        }
    }, [])

    return (
        <div className="audio-player">
            <button onClick={togglePlay}>
                {
                    isPlaying ? <FaPause /> : <FaPlay /> 
                }
            </button>

            <input
                min={0}
                max={duration || 0}
                value={currentTime}
                onChange={handleSeek}
                type="range"
                />

            <p>{getTime(currentTime)}/{getTime(duration)}</p>
            <p>{currentTime}</p>

            <audio 
                ref={audioRef}
                src={props.audioUrl}
                onTimeUpdate={() => {
                    if(audioRef.current) 
                        setCurrentTime(audioRef.current.currentTime)
                }}
                onLoadedMetadata={() => {
                    if (audioRef.current)
                        setDuration(audioRef.current.duration)
                }}
                />
        </div>
    );
}