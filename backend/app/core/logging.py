"""Centralized logging setup for readable local and server logs."""

import logging
import sys


def configure_logging(level: str = "INFO") -> None:
    """Configure root logger with timestamp, level, logger name, and message."""
    logging.basicConfig(
        level=level,
        format="%(asctime)s | %(levelname)-8s | %(name)s | %(message)s",
        datefmt="%Y-%m-%d %H:%M:%S",
        stream=sys.stdout,
        force=True,
    )
