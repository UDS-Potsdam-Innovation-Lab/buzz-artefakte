import 'package:flutter/material.dart';

/// Ein Status zum Antippen. Farben ausdrücklich gesetzt, weil das Chip-Thema
/// der App für die gewählte Fläche keine lesbare Schriftfarbe vorgibt.
class StatusChip extends StatelessWidget {
  const StatusChip({
    required this.label,
    required this.selected,
    required this.onSelected,
    super.key,
  });

  final String label;
  final bool selected;
  final VoidCallback onSelected;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return ChoiceChip(
      label: Text(label),
      labelStyle: TextStyle(
        color: selected ? colors.onPrimary : colors.onSurface,
      ),
      color: WidgetStatePropertyAll(
        selected ? colors.primary : colors.surfaceContainerHighest,
      ),
      selected: selected,
      showCheckmark: false,
      onSelected: (_) => onSelected(),
    );
  }
}
