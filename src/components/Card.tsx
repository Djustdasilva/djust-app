import React from "react"
import { Pressable } from "react-native"
import { myStyles } from "@/styles/main"


interface CardProps {
    children: React.ReactNode
    onPress?: () => void
}

export const Card: React.FC<CardProps> = ({ children, onPress }) => {
    return (
        <Pressable style={myStyles.card} onPress={onPress}>
            {children}
        </Pressable>
    )
}


