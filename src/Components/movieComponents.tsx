import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { Movie } from "../types/types";

type MovieCardProps = {
  movie: Movie;
  onPress?: (movie: Movie) => void;
};

export const MovieCard = ({ movie, onPress }: MovieCardProps) => {
  const year = movie.rel_date ? movie.rel_date.slice(0, 4) : "N/A";
  const rating =
    typeof movie.avg_rat === "number" ? movie.avg_rat.toFixed(1) : "—";

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => onPress?.(movie)}
      disabled={!onPress}
    >
      {movie.poster ? (
        <Image
          source={{ uri: movie.poster }}
          style={styles.poster}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.posterPlaceholder}>
          <Text style={styles.posterPlaceholderText}>No Poster</Text>
        </View>
      )}

      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={2}>
            {movie.title}
          </Text>
          {movie.adult ? (
            <View style={styles.adultBadge}>
              <Text style={styles.adultBadgeText}>18+</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.metaRow}>
          <Text style={styles.metaText}>{year}</Text>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.metaText}>
            {movie.language ? movie.language.toUpperCase() : "N/A"}
          </Text>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.ratingText}>
            ★ {rating} ({movie.vote_count ?? 0})
          </Text>
        </View>

        <Text style={styles.overview} numberOfLines={3}>
          {movie.overview || "No overview available."}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    marginHorizontal: 12,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    gap: 12,
  },
  poster: {
    width: 84,
    height: 126,
    borderRadius: 8,
    backgroundColor: "#e2e8f0",
  },
  posterPlaceholder: {
    width: 84,
    height: 126,
    borderRadius: 8,
    backgroundColor: "#1e293b",
    justifyContent: "center",
    alignItems: "center",
    padding: 6,
  },
  posterPlaceholderText: {
    color: "#94a3b8",
    fontSize: 12,
    textAlign: "center",
  },
  info: {
    flex: 1,
    justifyContent: "space-between",
    gap: 6,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 6,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
  },
  adultBadge: {
    backgroundColor: "#fee2e2",
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  adultBadgeText: {
    color: "#b91c1c",
    fontSize: 10,
    fontWeight: "700",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 6,
  },
  metaText: {
    fontSize: 12,
    color: "#64748b",
    fontWeight: "600",
  },
  dot: {
    fontSize: 12,
    color: "#94a3b8",
  },
  ratingText: {
    fontSize: 12,
    color: "#d97706",
    fontWeight: "700",
  },
  overview: {
    fontSize: 13,
    lineHeight: 18,
    color: "#475569",
  },
});
