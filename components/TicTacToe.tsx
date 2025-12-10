import React, { useState } from "react";
import { View, Text, TouchableOpacity, Button, StyleSheet } from "react-native";

export default function TicTacToe() {
  const [currentPlayer, setCurrentPlayer] = useState("O");

  const [c1, setC1] = useState("");
  const [c2, setC2] = useState("");
  const [c3, setC3] = useState("");
  const [c4, setC4] = useState("");
  const [c5, setC5] = useState("");
  const [c6, setC6] = useState("");
  const [c7, setC7] = useState("");
  const [c8, setC8] = useState("");
  const [c9, setC9] = useState("");

  const pressCell = (setter, value) => {
    if (value !== "") return;  
    setter(currentPlayer);
    setCurrentPlayer(currentPlayer === "O" ? "X" : "O");
  };

  const reset = () => {
    setC1(""); setC2(""); setC3("");
    setC4(""); setC5(""); setC6("");
    setC7(""); setC8(""); setC9("");
    setCurrentPlayer("O");
  };

  return (
    <View style={styles.container}>
      
      <Text style={styles.playerText}>Current Player: {currentPlayer}</Text>

      <View style={styles.board}>
        <TouchableOpacity style={styles.cell} onPress={() => pressCell(setC1, c1)}>
          <Text style={styles.cellText}>{c1}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cell} onPress={() => pressCell(setC2, c2)}>
          <Text style={styles.cellText}>{c2}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cell} onPress={() => pressCell(setC3, c3)}>
          <Text style={styles.cellText}>{c3}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cell} onPress={() => pressCell(setC4, c4)}>
          <Text style={styles.cellText}>{c4}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cell} onPress={() => pressCell(setC5, c5)}>
          <Text style={styles.cellText}>{c5}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cell} onPress={() => pressCell(setC6, c6)}>
          <Text style={styles.cellText}>{c6}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cell} onPress={() => pressCell(setC7, c7)}>
          <Text style={styles.cellText}>{c7}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cell} onPress={() => pressCell(setC8, c8)}>
          <Text style={styles.cellText}>{c8}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cell} onPress={() => pressCell(setC9, c9)}>
          <Text style={styles.cellText}>{c9}</Text>
        </TouchableOpacity>
      </View>

      <Button title="Reset Game" onPress={reset} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f4f4",
  },

  playerText: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
  },

  board: {
    width: 300,
    height: 300,
    flexDirection: "row",
    flexWrap: "wrap",
    borderWidth: 4,
    borderColor: "#333",
  },

  cell: {
    width: "33.33%",
    height: "33.33%",
    borderWidth: 2,
    borderColor: "#333",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
  },

  cellText: {
    fontSize: 48,
    fontWeight: "bold",
  },
});
