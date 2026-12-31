import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';

import 'collabhub.dart';

/// Sagt, was nicht geht, und bietet den nächsten Schritt an.
class ProblemView extends StatelessWidget {
  const ProblemView({required this.error, required this.onRetry, super.key});

  final Object error;
  final VoidCallback onRetry;

  @override
  Widget build(BuildContext context) {
    final known = error is CollabHubException
        ? error as CollabHubException
        : null;
    return Center(
      child: SingleChildScrollView(
        padding: const EdgeInsets.all(32),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          spacing: 16,
          children: [
            Text(
              known?.message ?? 'Die Tickets ließen sich nicht laden.',
              textAlign: TextAlign.center,
            ),
            if (known?.link case final link?)
              FilledButton(
                onPressed: () =>
                    launchUrl(link, mode: LaunchMode.externalApplication),
                child: Text(known?.linkLabel ?? 'Öffnen'),
              ),
            OutlinedButton(
              onPressed: onRetry,
              child: const Text('Noch einmal versuchen'),
            ),
          ],
        ),
      ),
    );
  }
}
